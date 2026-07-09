/* ============================================
   PosterBanao - Capacitor Native Bridge
   Android save/share support for wrapped builds
   ============================================ */

const NativeBridge = (() => {
  function capacitor() {
    return window.Capacitor || null;
  }

  function plugins() {
    return capacitor()?.Plugins || {};
  }

  function isAvailable() {
    return Boolean(
      capacitor()?.isNativePlatform?.() &&
      plugins().Filesystem &&
      plugins().Share
    );
  }

  function safeFilePart(value, fallback = 'poster') {
    return (value || fallback)
      .toString()
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .substring(0, 40) || fallback;
  }

  function filenameFor(templateId, shopName) {
    const template = TemplateRegistry.getById(templateId);
    const templateName = safeFilePart(template?.name, templateId || 'poster');
    const businessName = safeFilePart(shopName, 'business');
    return `${templateName}_${businessName}.png`;
  }

  async function writeCurrentCanvas({ directory, path }) {
    const { Filesystem } = plugins();
    const dataUrl = CanvasEngine.exportAsDataURL();
    const base64Data = dataUrl.split(',')[1];

    await Filesystem.writeFile({
      path,
      data: base64Data,
      directory,
      recursive: true
    });

    return Filesystem.getUri({ path, directory });
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result || '';
        resolve(result.toString().split(',')[1] || '');
      };
      reader.onerror = () => reject(new Error('Failed to read video file'));
      reader.readAsDataURL(blob);
    });
  }

  async function writeBlob({ blob, directory, path }) {
    const { Filesystem } = plugins();
    const base64Data = await blobToBase64(blob);

    await Filesystem.writeFile({
      path,
      data: base64Data,
      directory,
      recursive: true
    });

    return Filesystem.getUri({ path, directory });
  }

  async function downloadPoster(templateId, shopName, withWatermark = true, design = null) {
    if (!isAvailable()) return false;

    const profile = ProfileManager.getProfile();
    if (!profile) return false;

    await CanvasEngine.renderPoster(templateId, profile, { withWatermark, design });

    const filename = filenameFor(templateId, shopName);
    await writeCurrentCanvas({
      directory: 'DOCUMENTS',
      path: `PosterBanao/${filename}`
    });

    return true;
  }

  async function sharePoster(templateId, design = null) {
    if (!isAvailable()) return false;

    const profile = ProfileManager.getProfile();
    if (!profile) return false;

    const template = TemplateRegistry.getById(templateId);
    const isUnlocked = DownloadManager.isUnlocked(templateId);
    await CanvasEngine.renderPoster(templateId, profile, {
      withWatermark: !isUnlocked,
      design
    });

    const filename = `share_${Date.now()}_${filenameFor(templateId, profile.shopName)}`;
    const file = await writeCurrentCanvas({
      directory: 'CACHE',
      path: filename
    });

    await plugins().Share.share({
      title: `${template?.name || 'Poster'} - ${profile.shopName}`,
      text: `Greetings from ${profile.shopName}!`,
      files: [file.uri],
      dialogTitle: 'Share poster'
    });

    return true;
  }

  async function shareBlob(blob, filename, options = {}) {
    if (!isAvailable()) return false;

    const safeName = safeFilePart(filename, `invite_${Date.now()}`);
    const extension = filename?.toLowerCase().endsWith('.mp4') ? '.mp4' :
      filename?.toLowerCase().endsWith('.webm') ? '.webm' : '';
    const path = `share_${Date.now()}_${safeName}${safeName.endsWith(extension) ? '' : extension}`;
    const file = await writeBlob({
      blob,
      directory: 'CACHE',
      path
    });

    await plugins().Share.share({
      title: options.title || 'PosterBanao invite',
      text: options.text || '',
      files: [file.uri],
      dialogTitle: options.dialogTitle || 'Share invite'
    });

    return true;
  }

  return {
    isAvailable,
    downloadPoster,
    sharePoster,
    shareBlob
  };
})();

window.NativeBridge = NativeBridge;
