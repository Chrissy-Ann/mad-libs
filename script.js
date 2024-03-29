const $selectBox = document.getElementById('selectedStory')
const $lunchForm = document.getElementById('lunchRoom')
const $weatherForm = document.getElementById('weatherReport')
const $dialog = document.getElementById('dialog')
const $buttonClose = document.getElementById('close')
const $story = document.getElementById('story')

$lunchForm.classList.add('d-none')
$weatherForm.classList.add('d-none')

$selectBox.addEventListener('change', function () {
    if ($selectBox.value === 'Lunch Room') {
        $lunchForm.classList.remove('d-none')
        $weatherForm.classList.add('d-none')
    } else if ($selectBox.value === 'Weather Report') {
        $lunchForm.classList.add('d-none')
        $weatherForm.classList.remove('d-none')
    }
})

$lunchForm.addEventListener('submit', function(e) {
   e.preventDefault()
   $dialog.showModal()
   $story.innerHTML = `Make sure your lunch ${$lunchForm.elements.lrContainer.value} is filled with ${$lunchForm.elements.lrAdjective1.value} food. Do not go to 
   the ${$lunchForm.elements.lrAdjective2.value} food stand across the street from the school. The hamburgers 
   they serve are fried in ${$lunchForm.elements.lrNoun.value} and are made of ${$lunchForm.elements.lrAnimal.value} meat. So take a sandwich 
   made of ${$lunchForm.elements.lrVegetable1.value} or ${$lunchForm.elements.lrVegetable2.value}. It's much healthier!`
})

$weatherForm.addEventListener('submit', function(e) {
    e.preventDefault()
    $dialog.showModal()
    $story.innerHTML = `Early tomorrow, a ${$weatherForm.elements.wrAdjective1.value} front will collide with a mass of hot 
    ${$weatherForm.elements.wrPluralNoun1.value} moving from the north. This means we can expect ${$weatherForm.elements.wrAdjective2.value} 
    winds and occasional ${$weatherForm.elements.wrPluralNoun2.value} by late afternoon. Wind velocity will be 
    ${$weatherForm.elements.wrNumber1.value} miles an hour, and the high temperature should be around ${$weatherForm.elements.wrNumber2.value} 
    degrees. So, if you're going out, you had better plan on wearing your 
    ${$weatherForm.elements.wrArticleOfClothing.value}.`
})

$buttonClose.addEventListener('click', function () {
    $dialog.close()
    $lunchForm.classList.add('d-none')
    $lunchForm.reset()
    $weatherForm.classList.add('d-none')
    $weatherForm.reset()
})