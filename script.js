// Function for real-time sync
function update() {
    const fields = [
        'name', 'dob', 'sex', 'marital', 'lga', 'nation', 'state', 'address', 'phone', 'email',
        'pri', 'sec', 'uni', 'c1', 'c1-d', 'c2', 'c2-d', 'c3', 'c3-d', 'hobbies', 
        'ref1', 'ref2', 'ref3', 'work', 'skills'
    ];

    fields.forEach(id => {
        const input = document.getElementById('in-' + id);
        const output = document.getElementById('out-' + id);
        if (input && output) output.innerText = input.value;
    });

    // Education Dates
    document.getElementById('out-pri-dates').innerText = combine('in-pri-s', 'in-pri-e');
    document.getElementById('out-sec-dates').innerText = combine('in-sec-s', 'in-sec-e');
    document.getElementById('out-uni-dates').innerText = combine('in-uni-s', 'in-uni-e');

    // Toggle Optional Sections
    toggle('in-work', 'sec-work');
    toggle('in-skills', 'sec-skills');
}

function combine(s, e) {
    const start = document.getElementById(s).value;
    const end = document.getElementById(e).value;
    return (start || end) ? `(${start} - ${end})` : "";
}

function toggle(inputId, sectionId) {
    const val = document.getElementById(inputId).value;
    const sec = document.getElementById(sectionId);
    val.trim() === "" ? sec.classList.add('hidden') : sec.classList.remove('hidden');
}

// Mobile Toggle Function
function toggleMobileView() {
    const editor = document.getElementById('editor-side');
    const preview = document.getElementById('preview-side');
    const btn = document.getElementById('view-toggle');

    if (preview.classList.contains('hidden-mobile')) {
        preview.classList.remove('hidden-mobile');
        editor.classList.add('hidden-mobile');
        btn.innerText = "Switch to Edit";
    } else {
        preview.classList.add('hidden-mobile');
        editor.classList.remove('hidden-mobile');
        btn.innerText = "Switch to Preview";
    }
}

function downloadPDF() {
    const element = document.getElementById('cv-content');
    const name = document.getElementById('in-name').value || "CV";
    html2pdf().set({
        margin: 5,
        filename: name.replace(/\s+/g, '_') + '.pdf',
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }).from(element).save();
}

// Auto-attach listeners
document.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', update);
});

window.onload = update;