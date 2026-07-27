
const button = document.getElementById("start");

const music = document.getElementById("music");

const photos = document.querySelectorAll(".photo");



button.onclick = ()=>{


    // เริ่มเพลง

    music.play();



    // เลื่อนลงไปหารูป

    document
    .getElementById("memory")
    .scrollIntoView({

        behavior:"smooth"

    });


};





// ระบบรูป Fade ตอนเลื่อนถึง


const observer = new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},{

threshold:.5

});



photos.forEach(photo=>{

observer.observe(photo);

});





// ข้อความท้าย

const message = `

นี้ก็ผ่าน 1 เดือนละนะ🤍

    ไออ้วนนน

ถึงมันจะเป็นเวลาไม่นาน(ก็นานอยู่นะ)

แต่ทุกวันที่เค้ามีเธออะ

เค้าแบบมีความสุขมากๆเลยนะ

ถึงจะขัดใจเธอไปหน่อย แต่อย่าพึ่งรำคาญกันนะ

รักเธอนะ ❤️

`;



let i=0;


function typeWriter(){


if(i < message.length){


document.getElementById("typing").innerHTML += message.charAt(i);


i++;


setTimeout(typeWriter,80);


}


}



const letter = document.getElementById("letter");


const letterObserver = new IntersectionObserver((entries)=>{


if(entries[0].isIntersecting){

typeWriter();

letterObserver.disconnect();

}


});



letterObserver.observe(letter);
