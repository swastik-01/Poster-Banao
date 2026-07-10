/* ============================================
   PosterBanao - Download & Share Manager
   Handles HD poster download and WhatsApp sharing
   ============================================ */

const DownloadManager = (() => {
  let activeDesign = null;

  function setActiveDesign(design) {
    activeDesign = design ? CanvasEngine.cloneDesign(design) : null;
  }

  function isUnlocked() {
    return true;
  }

  function markUnlocked() {
    return true;
  }

  /**
   * Download the poster as PNG.
   * @param {string} templateId - For filename.
   * @param {string} shopName - For filename.
   * @param {boolean} withWatermark - Kept for old callers; defaults to HD/no watermark.
   */
  async function downloadPoster(templateId, shopName, withWatermark = false) {
    const profile = ProfileManager.getProfile();
    if (!profile) return false;

    try {
      if (window.NativeBridge?.isAvailable?.()) {
        return NativeBridge.downloadPoster(templateId, shopName, Boolean(withWatermark), activeDesign);
      }

      await CanvasEngine.renderPoster(templateId, profile, {
        withWatermark: Boolean(withWatermark),
        design: activeDesign
      });

      const blob = await CanvasEngine.exportAsBlob('image/png');
      if (!blob) throw new Error('Failed to export poster');

      const template = TemplateRegistry.getById(templateId);
      const safeName = (shopName || 'poster').replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);
      const templateName = (template?.name || 'poster').replace(/[^a-zA-Z0-9]/g, '_');
      const filename = `${templateName}_${safeName}.png`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      return true;
    } catch (e) {
      console.error('Download failed:', e);
      return false;
    }
  }

  async function shareToWhatsApp(templateId) {
    const profile = ProfileManager.getProfile();
    if (!profile) return false;

    const template = TemplateRegistry.getById(templateId);
    const displayName = ProfileManager.getDisplayName(profile) || profile.shopName || 'PosterBanao';

    try {
      if (window.NativeBridge?.isAvailable?.()) {
        return NativeBridge.sharePoster(templateId, activeDesign);
      }

      await CanvasEngine.renderPoster(templateId, profile, {
        withWatermark: false,
        design: activeDesign
      });

      const blob = await CanvasEngine.exportAsBlob('image/png');
      if (!blob) throw new Error('Failed to export poster');

      if (navigator.share && navigator.canShare) {
        const file = new File([blob], `${template?.name || 'poster'}.png`, { type: 'image/png' });
        const shareData = {
          title: `${template?.name || 'Poster'} - ${displayName}`,
          text: `Greetings from ${displayName}`,
          files: [file]
        };

        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          return true;
        }
      }

      const downloaded = await downloadPoster(templateId, displayName, false);
      if (downloaded) {
        const lines = [`Greetings from ${displayName}`];
        if (profile.phone) lines.push(`Phone: ${profile.phone}`);
        const text = encodeURIComponent(lines.join('\n'));
        window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
      }
      return true;
    } catch (e) {
      console.error('Share failed:', e);
      const lines = [`Greetings from ${displayName}`];
      if (profile.phone) lines.push(`Phone: ${profile.phone}`);
      const text = encodeURIComponent(lines.join('\n'));
      window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
      return false;
    }
  }

  function showConfetti() {
    const colors = ['#FF6B2C', '#E91E8C', '#FFB800', '#00BFA6', '#7C3AED', '#3B82F6'];
    const container = document.body;

    for (let i = 0; i < 40; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 0.5 + 's';
      piece.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
      piece.style.width = (Math.random() * 8 + 4) + 'px';
      piece.style.height = (Math.random() * 8 + 4) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 3000);
    }
  }

  return {
    isUnlocked,
    markUnlocked,
    setActiveDesign,
    downloadPoster,
    shareToWhatsApp,
    showConfetti
  };
})();
