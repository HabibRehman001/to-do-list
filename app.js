function save(){
    var val = document.getElementById('inpt').value
    var li = document.createElement('li');
    li.innerText = val;
    var ul = document.getElementsByTagName('ul')[0];
    ul.appendChild(li);
        document.getElementById('inpt').value = '';

}