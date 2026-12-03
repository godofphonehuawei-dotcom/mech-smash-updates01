export default function(api) {
  const back = Array.from(document.querySelectorAll('#over > .nb'))
    .find(button => button.textContent.trim().startsWith('← กลับ'));
  if (back) {
    const pages = new Set((back.dataset.p || '').split(/\s+/).filter(Boolean));
    pages.add('workshop');
    back.dataset.p = Array.from(pages).join(' ');
  }
  api.notify('แก้ปุ่มออกจากโรงซ่อมหุ่นแล้ว');
}
