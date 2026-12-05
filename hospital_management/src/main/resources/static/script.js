const apiUrl = "/api/patients";
const form = document.getElementById("patientForm");
const table = document.getElementById("patientTable");
const message = document.getElementById("message");
const fields = ["patientName", "age", "gender", "phone", "disease", "admissionDate"];
const get = id => document.getElementById(id);

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

async function loadPatients() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Could not load patient records");
        const patients = await response.json();
        table.innerHTML = "";
        if (patients.length === 0) {
            table.innerHTML = '<tr><td colspan="8">No patient records found</td></tr>';
            return;
        }
        patients.forEach(patient => {
            const row = document.createElement("tr");
            [patient.patientId, patient.patientName, patient.age, patient.gender,
             patient.phone, patient.disease, patient.admissionDate].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });
            const actions = document.createElement("td");
            const edit = document.createElement("button");
            edit.textContent = "Edit";
            edit.className = "edit";
            edit.onclick = () => editPatient(patient);
            const del = document.createElement("button");
            del.textContent = "Delete";
            del.className = "delete";
            del.onclick = () => deletePatient(patient.patientId);
            actions.append(edit, del);
            row.appendChild(actions);
            table.appendChild(row);
        });
    } catch (error) {
        table.innerHTML = '<tr><td colspan="8">Unable to load records. Check Spring Boot.</td></tr>';
        showMessage(error.message, "error");
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    const patient = {
        patientName: get("patientName").value.trim(),
        age: Number(get("age").value),
        gender: get("gender").value,
        phone: get("phone").value.trim(),
        disease: get("disease").value.trim(),
        admissionDate: get("admissionDate").value
    };
    const id = get("patientId").value;
    try {
        const response = await fetch(id ? `${apiUrl}/${id}` : apiUrl, {
            method: id ? "PUT" : "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(patient)
        });
        if (!response.ok) throw new Error(id ? "Unable to update patient" : "Unable to add patient");
        showMessage(id ? "Patient updated successfully" : "Patient added successfully", "success");
        resetForm();
        loadPatients();
    } catch (error) {
        showMessage(error.message + ". Check backend and database.", "error");
    }
});

function editPatient(patient) {
    get("patientId").value = patient.patientId;
    fields.forEach(field => get(field).value = patient[field] ?? "");
    get("formTitle").textContent = "Update Patient";
    get("saveButton").textContent = "Update Patient";
    get("cancelButton").hidden = false;
    showMessage("Edit the details and click Update Patient", "success");
    window.scrollTo({top: 0, behavior: "smooth"});
}

async function deletePatient(id) {
    if (!confirm("Are you sure you want to delete this patient?")) return;
    try {
        const response = await fetch(`${apiUrl}/${id}`, {method: "DELETE"});
        if (!response.ok) throw new Error("Unable to delete patient");
        showMessage("Patient deleted successfully", "success");
        loadPatients();
    } catch (error) {
        showMessage(error.message, "error");
    }
}

function resetForm() {
    form.reset();
    get("patientId").value = "";
    get("formTitle").textContent = "Add Patient";
    get("saveButton").textContent = "Add Patient";
    get("cancelButton").hidden = true;
}

get("cancelButton").addEventListener("click", resetForm);
get("refreshButton").addEventListener("click", loadPatients);
loadPatients();
