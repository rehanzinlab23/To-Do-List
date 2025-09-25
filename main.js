// Global

const inputBox = document.getElementById('input-box');

const listContainer = document.getElementById('list-container');

// Function for adding a task

function addTask() {
     if(inputBox === '') {
          alert('You must write something!');
     } else {
          let li = document.createElement('li');
          li.innerHTML = inputBox.value;
          listContainer.appendChild(li);
          let span = document.createElement('span');
          span.innerHTML = '\u00d7';
          li.appendChild(span);
     }
     inputBox.value = '';
     saveData();
};

// EventListner for Add Button and Cross(x)

listContainer.addEventListener('click', function(e){

if (e.target.tagName === 'LI') {
     e.target.classList.toggle('checked');
     saveData();
}

else if (e.target.tagName === 'SPAN') {
     e.target.parentElement.remove();
     saveData()
}
}, false);

// Function for showing data after reload the browser page

function saveData() {
     localStorage.setItem('data', listContainer.innerHTML);
};

// Function for showing data after closing the browser

function showTask() {
     listContainer.innerHTML = localStorage.getItem('data');
};

// Calling a Function

showTask();