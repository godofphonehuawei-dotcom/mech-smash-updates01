// Android WebView start-button compatibility hotfix for older hosted HTML.
export default function(api) {
  const button = document.getElementById('go');
  if (!button) throw new Error('ไม่พบปุ่มเริ่มเกม (#go)');
  if (button.dataset.msWebviewStartFix === '1') return;
  button.dataset.msWebviewStartFix = '1';
  button.addEventListener('pointerdown', event => {
    if (event.isPrimary === false) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    try {
      if (typeof PointerEvent === 'function') {
        button.dispatchEvent(new PointerEvent('pointerup', {
          bubbles: true, cancelable: true,
          pointerId: event.pointerId || 1,
          pointerType: event.pointerType || 'touch',
          isPrimary: true, button: 0
        }));
      }
    } catch (error) { console.warn('[MECH SMASH] pointerup fallback:', error); }
    button.click();
  }, { capture: true, passive: false });
  console.info('[MECH SMASH] WebView start-button fix active');
}
