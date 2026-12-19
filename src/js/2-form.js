const form = document.querySelector('.feedback-form')
const formData = {
    email: '',
    message: '',
}

document.addEventListener('DOMContentLoaded', pageInit)
function pageInit() {
    const data = getData()
    
    formData.email = data.email || '';
    formData.message = data.message || '';

    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
}

form.addEventListener('input', saveData)
function saveData(e) {
    const { name, value } = e.target;
    formData[name] = value.trim();
    localStorage.setItem("feedback-form-state", JSON.stringify(formData))
}

function deleteData() {
    localStorage.removeItem('feedback-form-state');
    formData.email = '';
    formData.message = '';
}

function getData() {
    const string = localStorage.getItem("feedback-form-state");
    const data = JSON.parse(string);
    return data ? data : {};
}

form.addEventListener('submit', submitFn);
function submitFn(e) {
    e.preventDefault();
    if (!formData.email || !formData.message) {
        return alert('Fill please all fields')
    }
    console.log(formData);   
    deleteData();
    form.reset();
}