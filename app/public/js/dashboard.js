(function(){
  // Guard: run only on dashboard pages
  const pageRoot = document.querySelector('.container-fluid .row');
  if (!pageRoot) return;

  // Active nav link highlight (sidebar and offcanvas)
  const path = window.location.pathname;
  document.querySelectorAll('.dash-sidebar a.nav-link, #dashNav a.nav-link').forEach(a => {
    if (path.indexOf(new URL(a.href, window.location.origin).pathname) === 0) {
      a.classList.add('active');
    }
  });

  // Search filter
  const searchInput = document.getElementById('dashSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase();
      document.querySelectorAll('table tbody tr').forEach(tr => {
        const text = tr.innerText.toLowerCase();
        tr.style.display = text.indexOf(q) > -1 ? '' : 'none';
      });
    });
  }

  // Dropdown filter (status/active) — client-side convenience only
  document.querySelectorAll('.dash-filter').forEach(el => {
    el.addEventListener('click', () => {
      const key = el.getAttribute('data-filter-key');
      const value = el.getAttribute('data-filter-value');
      document.querySelectorAll('table tbody tr').forEach(tr => {
        let match = true;
        if (key === 'status') {
          const badge = tr.querySelector('span.badge');
          const v = badge ? badge.textContent.trim().toLowerCase() : '';
          match = !value || v === value;
        }
        if (key === 'active') {
          const cell = tr.querySelector('span.badge');
          const v = cell ? cell.textContent.trim().toLowerCase() : '';
          match = !value || v === value;
        }
        tr.style.display = match ? '' : 'none';
      });
    });
  });

  // Bulk selection + actions (Consultations)
  (function(){
    const selectAll = document.getElementById('selectAll');
    const checks = document.querySelectorAll('.row-check');
    const forms = [
      { form: document.getElementById('bulkDeleteForm'), input: document.getElementById('bulkDeleteIds') },
      { form: document.getElementById('bulkStatusNewForm'), input: document.getElementById('bulkStatusNewIds') },
      { form: document.getElementById('bulkStatusProgForm'), input: document.getElementById('bulkStatusProgIds') },
      { form: document.getElementById('bulkStatusDoneForm'), input: document.getElementById('bulkStatusDoneIds') },
    ];
    function getSelected(){ return Array.from(document.querySelectorAll('.row-check:checked')).map(c=>c.value); }
    function sync(){
      const ids = getSelected();
      forms.forEach(({form,input})=>{
        if (!form) return;
        if (input) input.value = ids.join(',');
        const btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = ids.length === 0;
      });
    }
    if (selectAll) selectAll.addEventListener('change', ()=>{
      checks.forEach(c=>{ c.checked = selectAll.checked; });
      sync();
    });
    checks.forEach(c=> c.addEventListener('change', sync));
    sync();
  })();

  // Bulk selection + actions (Services)
  (function(){
    const selectAll = document.getElementById('svcSelectAll');
    const checks = document.querySelectorAll('.svc-row-check');
    const forms = [
      { form: document.getElementById('svcBulkDeleteForm'), input: document.getElementById('svcBulkDeleteIds') },
      { form: document.getElementById('svcBulkActiveTrueForm'), input: document.getElementById('svcBulkActiveTrueIds') },
      { form: document.getElementById('svcBulkActiveFalseForm'), input: document.getElementById('svcBulkActiveFalseIds') },
    ];
    function getSelected(){ return Array.from(document.querySelectorAll('.svc-row-check:checked')).map(c=>c.value); }
    function sync(){
      const ids = getSelected();
      forms.forEach(({form,input})=>{
        if (!form) return;
        if (input) input.value = ids.join(',');
        const btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = ids.length === 0;
      });
    }
    if (selectAll) selectAll.addEventListener('change', ()=>{
      checks.forEach(c=>{ c.checked = selectAll.checked; });
      sync();
    });
    checks.forEach(c=> c.addEventListener('change', sync));
    sync();
  })();

  // Toasts on ok param
  (function(){
    const toastEl = document.getElementById('dashToast');
    if (!toastEl) return;
    const ok = toastEl.getAttribute('data-ok');
    if (!ok) return;
    const body = document.getElementById('dashToastBody');
    const msg = ok==='created' ? 'Created successfully' : ok==='updated' ? 'Updated successfully' : ok==='deleted' ? 'Deleted successfully' : 'Success';
    if (body) body.textContent = msg;
    const t = new bootstrap.Toast(toastEl, { delay: 2400 });
    t.show();
  })();
})();

