const form = document.querySelector('.feedback-form')
const formState = {
    email: '',
    message: '',
}

document.addEventListener('DOMContentLoaded', pageInit)
function pageInit() {
    const data = getData()
    
    formState.email = data.email || '';
    formState.message = data.message || '';

    form.elements.email.value = formState.email;
    form.elements.message.value = formState.message;
}

form.addEventListener('input', saveData)
function saveData(e) {
    const { name, value } = e.target;
    formState[name] = value.trim();
    localStorage.setItem("feedback-form-state", JSON.stringify(formState))
}

function deleteData() {
    localStorage.removeItem('feedback-form-state');
    formState.email = '';
    formState.message = '';
    form.reset();
}

function getData() {
    const string = localStorage.getItem("feedback-form-state");
    const data = JSON.parse(string);
    return data ? data : {};
}

form.addEventListener('submit', submitFn);
function submitFn(e) {
    e.preventDefault();
    if (!formState.email || !formState.message) {
        alert('Fill please all fields')
    }
    deleteData()
}