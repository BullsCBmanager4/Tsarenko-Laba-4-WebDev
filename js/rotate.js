var classes = ['rot-90', 'rot-180', 'rot-270', 'rot-360'];
var currentStep = 0;

function rotate() {
    var kolobokImg = document.getElementById('kolobok');
    

    if (currentStep < classes.length) {

        kolobokImg.setAttribute('class', classes[currentStep]);
        currentStep++;
    } else {

        kolobokImg.setAttribute('class', '');
        currentStep = 0;
    }
}