const STORAGE_KEY = 'savedAddresses_v1';
let addresses = [];
let lastSavedId = null; // track recently saved address for highlighting/toast

// show/hide helpers for the form
function showForm() {
    const f = document.getElementById('addressForm');
    if (!f) return;
    f.style.display = '';
    f.setAttribute('aria-hidden', 'false');
    const nameField = document.getElementById('name');
    if (nameField) nameField.focus();
}

function hideForm() {
    const f = document.getElementById('addressForm');
    if (!f) return;
    f.style.display = 'none';
    f.setAttribute('aria-hidden', 'true');
}

function load() {
    try{addresses = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')}catch(e){addresses=[]}
    render();
}

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses));
    render();
}

function render(){
    const list = document.getElementById('addressList');
    const count = document.getElementById('countChip');
    list.innerHTML = '';
    count.textContent = addresses.length;
    // update default address display
    const defaultEl = document.getElementById('defaultAddress');
    if (defaultEl) {
        const def = addresses.find(a => a.isDefault);
        if (def) {
            defaultEl.innerHTML = `<div style="padding:12px;border:1px solid #eee;border-radius:8px;background:var(--card);">` +
                `<div style="display:flex;justify-content:space-between;align-items:center"><strong>Default Address</strong><span class=\"chip\">Default</span></div>` +
                `<div class=\"address-small\">${escapeHtml(def.name)} — ${escapeHtml(def.street)}, ${escapeHtml(def.city)}, ${escapeHtml(def.state)} - ${escapeHtml(def.zip)}</div>` +
                (def.phone ? `<div class=\"address-small\">☎ ${escapeHtml(def.phone)}</div>` : '') +
                `</div>`;
        } else {
            defaultEl.innerHTML = '<div class="empty">No default address set</div>';
        }
    }
    if(addresses.length === 0){
        list.innerHTML = '<div class="empty">No saved addresses yet. Add one using the form.</div>';
        return;
    }
    addresses.forEach(addr=>{
        const el = document.createElement('div'); el.className = 'address-item';
        el.dataset.id = addr.id;
        if(lastSavedId && addr.id === lastSavedId) {
            el.classList.add('highlight');
            // remove highlight after a short delay
            setTimeout(()=>{
                el.classList.remove('highlight');
            }, 3000);
            // clear the tracker after rendering once
            lastSavedId = null;
        }
        const left = document.createElement('div'); left.className='address-meta';
                left.innerHTML = `
                    <div style="display:flex;justify-content:space-between;align-items:center">
                        <strong>${escapeHtml(addr.name)}</strong>
                        ${addr.isDefault?'<span class="chip">Default</span>':''}
                    </div>
                    <div class="address-rows" style="display:grid;grid-template-columns:1fr 110px;gap:8px;margin-top:8px;align-items:center">
                        <div>${escapeHtml(addr.street)}, ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)}</div>
                        <div style="text-align:right;font-weight:600;color:var(--muted)">${escapeHtml(addr.zip)}</div>
                    </div>
                    <div style="margin-top:8px">${addr.phone?`☎ ${escapeHtml(addr.phone)}`:''}</div>
                `;
        const right = document.createElement('div'); right.className='controls';

        const edit = document.createElement('button'); edit.textContent='Edit'; edit.className='btn-muted';
        edit.onclick = ()=>startEdit(addr.id);

        const del = document.createElement('button'); del.textContent='Delete'; del.className='btn-muted';
        del.onclick = ()=>{ if(confirm('Delete this address?')){ deleteAddress(addr.id);} };

        const def = document.createElement('button'); def.textContent='Set Default'; def.className='btn-primary';
        def.style.padding='6px 8px'; def.onclick = ()=>setDefault(addr.id);

        right.appendChild(edit); right.appendChild(del); right.appendChild(def);
        el.appendChild(left); el.appendChild(right);
        list.appendChild(el);
    });
}

function escapeHtml(s){return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]))}

function addOrUpdateAddress(e){
    e.preventDefault();
    const idField = document.getElementById('addrId');
    const name = document.getElementById('name').value.trim();
    const street = document.getElementById('street').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const zip = document.getElementById('zip').value.trim();
    const phone = document.getElementById('phone').value.trim();
    if(!name || !street || !city || !state || !zip){ alert('Please fill required fields.'); return }

    const existingId = idField.value;
    if(existingId){
        const idx = addresses.findIndex(a=>a.id===existingId);
        if(idx>-1){
            addresses[idx] = {...addresses[idx], name, street, city, state, zip, phone};
            // show toast for updated address
            lastSavedId = existingId;
            showSavedToast(addresses[idx]);
        }
    } else {
        const newAddr = { id: String(Date.now()) + Math.random().toString(36).slice(2,7), name, street, city, state, zip, phone, isDefault: addresses.length===0 };
        addresses.push(newAddr);
        // mark newly saved address for highlight + show toast
        lastSavedId = newAddr.id;
        showSavedToast(newAddr);
    }
    clearForm(); save(); hideForm();
}

function startEdit(id){
    // prefer opening the editor in a separate window; fallback to inline form when popup blocked
    try{
        openEditorWindow(id);
    }catch(e){
        // fallback: populate the inline form
        const a = addresses.find(x=>x.id===id); if(!a) return;
        document.getElementById('addrId').value = a.id;
        document.getElementById('name').value = a.name;
        document.getElementById('street').value = a.street;
        document.getElementById('city').value = a.city;
        document.getElementById('state').value = a.state;
        document.getElementById('zip').value = a.zip;
        document.getElementById('phone').value = a.phone || '';
        // ensure the form is visible for editing
        showForm();
        const wrap = document.querySelector('.wrap');
        if (wrap) wrap.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
}

function deleteAddress(id){
    addresses = addresses.filter(a=>a.id!==id);
    if(!addresses.some(a=>a.isDefault) && addresses.length>0){ addresses[0].isDefault = true }
    save();
}

function setDefault(id){
    addresses = addresses.map(a=> ({...a, isDefault: a.id===id})); save();
}

function clearForm(){
    document.getElementById('addrId').value='';
    document.getElementById('addressForm').reset();
}

// bind submit if the inline form exists (we removed it from the template in some setups)
const addressFormEl = document.getElementById('addressForm');
if (addressFormEl) addressFormEl.addEventListener('submit', addOrUpdateAddress);
// cancel should clear and hide the form (guarded)
const cancel = document.getElementById('cancelBtn');
if (cancel) cancel.addEventListener('click', () => { clearForm(); hideForm(); });

// Add Address button: open a separate editor popup (or fallback to inline form)
const addBtn = document.getElementById('addAddressBtn');
if (addBtn) addBtn.addEventListener('click', (ev) => { ev.preventDefault(); openEditorWindow(); });

// Open a separate editor window for add/edit
function openEditorWindow(editId){
        // try to open a small window and write a minimal form that uses localStorage
        const cssHrefEl = document.querySelector('link[rel="stylesheet"]');
        const cssHref = cssHrefEl ? cssHrefEl.href : '';
        const w = window.open('', '_blank', 'width=720,height=820');
        if (!w) {
                // popup blocked — fallback inline
                if (editId) startEdit(editId); else { clearForm(); showForm(); }
                return;
        }

        const html = `<!doctype html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width,initial-scale=1">
            <title>${editId ? 'Edit Address' : 'Add Address'}</title>
            ${cssHref ? `<link rel="stylesheet" href="${cssHref}">` : ''}
            <style>body{padding:18px;background:var(--bg);font-family:inherit}.wrap{max-width:720px;margin:0 auto}</style>
        </head>
        <body>
        <div class="wrap">
            <h1 style="font-size:20px;margin-bottom:12px">${editId ? 'Edit Address' : 'Add Address'}</h1>
            <form id="editorForm">
                <input type="hidden" id="addrId">
                <div style="background:var(--card);padding:16px;border-radius:10px;border:1px solid var(--soft-border);">
                    <label for="name">Name</label>
                    <div class="field"><span class="icon" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z" fill="currentColor"/></svg>
                            </span><input id="name" type="text" placeholder="Full name" required></div>
                    <label for="street">Street Address</label>
                    <div class="field"><span class="icon" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3l8 7h-3v8h-10v-8h-3l8-7z" fill="currentColor"/></svg>
                            </span><input id="street" type="text" placeholder="123 Main St" required></div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                        <div><label for="city">City</label><div class="field"><span class="icon" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l7 6v12h-5v-7h-4v7h-5v-12z" fill="currentColor"/></svg>
                                </span><input id="city" type="text" placeholder="City" required></div></div>
                        <div><label for="state">State</label><div class="field"><span class="icon" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="currentColor"/></svg>
                                </span><input id="state" type="text" placeholder="State" required></div></div>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:8px">
                        <div><label for="zip">Pincode</label><div class="field"><span class="icon" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/></svg>
                                </span><input id="zip" type="text" placeholder="Pincode" required></div></div>
                        <div><label for="phone">Phone</label><div class="field"><span class="icon" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 01.95-.27c1.05.27 2.2.42 3.4.42a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.15 2.35.42 3.4.1.34.03.72-.27.95l-2.03 1.44z" fill="currentColor"/></svg>
                                </span><input id="phone" type="tel" placeholder="Phone number"></div></div>
                    </div>
                    <div style="margin-top:12px;display:flex;gap:8px">
                        <button class="btn-primary" type="submit">Save Address</button>
                        <button type="button" id="editorCancel" class="btn-muted">Cancel</button>
                    </div>
                </div>
            </form>
        </div>
        <script>
        (function(){
            const STORAGE_KEY = '${STORAGE_KEY}';
            let addresses = [];
            try{ addresses = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') }catch(e){ addresses = [] }

            function escapeHtml(s){return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c]))}

            const form = document.getElementById('editorForm');
            const idField = document.getElementById('addrId');
            form.addEventListener('submit', function(e){
                    e.preventDefault();
                    const name = document.getElementById('name').value.trim();
                    const street = document.getElementById('street').value.trim();
                    const city = document.getElementById('city').value.trim();
                    const state = document.getElementById('state').value.trim();
                    const zip = document.getElementById('zip').value.trim();
                    const phone = document.getElementById('phone').value.trim();
                    if(!name||!street||!city||!state||!zip){ alert('Please fill required fields.'); return }
                    const existingId = idField.value;
                    if(existingId){
                            const idx = addresses.findIndex(a=>a.id===existingId);
                            if(idx>-1){ addresses[idx] = {...addresses[idx], name, street, city, state, zip, phone}; }
                    } else {
                            const newAddr = { id: String(Date.now()) + Math.random().toString(36).slice(2,7), name, street, city, state, zip, phone, isDefault: addresses.length===0 };
                            addresses.push(newAddr);
                    }
                    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses)); }catch(e){/*no-op*/}
                    // inform opener to refresh
                    try{ if(window.opener && typeof window.opener.refreshAddresses === 'function') window.opener.refreshAddresses(); }catch(e){}
                    window.close();
            });

            document.getElementById('editorCancel').addEventListener('click',()=>window.close());

            // if opener supplied an id via window.name, populate form for edit
            try{
                const maybe = wopenerId();
                if(maybe){
                    const addr = addresses.find(a=>a.id===maybe);
                    if(addr){ idField.value = addr.id; document.getElementById('name').value = addr.name; document.getElementById('street').value = addr.street; document.getElementById('city').value = addr.city; document.getElementById('state').value = addr.state; document.getElementById('zip').value = addr.zip; document.getElementById('phone').value = addr.phone || ''; }
                }
            }catch(e){}

            function wopenerId(){ try{ return window.name && window.name.startsWith('addr:')? window.name.slice(5): null }catch(e){return null} }
        })();
        <\/script>
        </body>
        </html>`;

        // write content to popup
        w.document.open();
        w.document.write(html);
        w.document.close();
        // if editing an existing id, provide it via window.name so popup can read it after load
        if (editId) w.name = 'addr:' + editId;
}

// expose a refresh function so popup can call back
function refreshAddresses(){ load(); }


// small toast helper to show saved address summary
function showSavedToast(addr){
    try{
        const t = document.getElementById('savedToast');
        t.textContent = `Saved: ${addr.name} — ${addr.street}, ${addr.city}`;
        t.classList.add('visible');
        setTimeout(()=> t.classList.remove('visible'), 3500);
    }catch(e){/* no-op */}
}

// Initialize
load();