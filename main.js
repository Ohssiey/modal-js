//variable

let openBtn = document.getElementById('open-btn');
let modalContainer = document.getElementById('modal-container');
let closeBtn = document.getElementById('close-btn');


// event listeners

openBtn.addEventListener('click', function() {

    modalContainer.style.display = 'block';
});

closeBtn.addEventListener('click', function() {

    modalContainer.style.display = 'none';
});


// block for making the modal disappear when anywhere on the window is clicked
// the window is the highest level above the document
window.addEventListener('click', function(e) {

    if(e.target === modalContainer) {
        modalContainer.style.display = 'none';
    }
});