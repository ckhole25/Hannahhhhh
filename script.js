// =============================================
//  LETTERS — Add your personal messages below!
// =============================================

const letters = [
  {
    title: "When you feel overwhelmed",
    content: `Hi bebe, breathe.

I know right now everything feels like it's piling up especially with all the studying and endless activities, I understand  it's a lot to carry all at once. But I want you to know, you got this po. I'll always be here whenver you feel like it's all too much na ha

Make sure to always remember to take it one breath at a time. I believe in you and you're so very much capable of all the stuff that you put your mind to. Just remember to take breaks when you have to po 

You've got this, Aight. You always do. 💕`
  },
  {
    title: "When you feel sad",
    content: `My sweet pretty girl Aight, I know sometimes the world can feel heavy and your heart can feel like it's carrying too much.

It's okay to feel that way bebe.Let yourself feel it don't rush it, don't fight it. Sadness means your heart is big enough to feel deeply, and that's one of the most beautiful things about you po.

Whatever it is that's making your heart heavy, I hope you know that it won't last forever. The sky always gets bright again after the storm.

I just want to let you know that I'm here. Even through a screen, even through the miles, I'm holding your hand in every way that I can.

You are so loved. Never forget that. 🌸`
  },
  {
    title: "When you need assurance",
    content: `Let me remind you of some things, because sometimes we forget:

You are enough bebe. Even in this when you don't feel like you are. I'll make sure to make you remember that you still are po

You are not too much. You are not too little. You are not a burden and you are not hard to love po. Loving you has been like breathing to me, it has become second nature and I just want you to know that 

I chose you. I keep choosing you. Not because I have to, but because you make everything a little warmer, a little brighter, a little more worth it.

Whatever doubts crept in today I hope this letter chases them away. You are everything, pretty girl. Everything. 💗`
  },
  {
    title: "When I miss you",
    content: `HI BEBE THIS LETTER IS FOR WHEN I MISS YOU, which is like every other second the time passes that i dont get to be with you or do silly  

things with you, but this letter is to remind you lang po na there's not an hour in the day that I dont Think about you and wonder about how you're feeling

and doing. So yon I hope to spend more time with you and create more happy and sweet mamories. I miss you tons and I just wanna kiss you and baby you all the time
hehe
  
I miss you so much. 🌷`
  },
  {
    title: "Open when we're together officially",
    content: `HI MY PRETTY GF 😊

If you're readng this now then you finally said yes to me hhihih. I just want to say that I'm very greatful po because you gave me this 

opportunity to love you and be with you. I keep telling you that loving you is a privilege and i still stand on that po. With you life feels a lot less of just surviving

it feels light, warm annd full of joy. You heal something inside me each time we spend time with each other and I really hope I do the same for you

Being with you just feel right and i can't imagine myself spending the rest of my life with anyone else. I'll do my best po to be here for you not just in your strongest days

but also in your weakest. I also will do my best to your constant in this world full of doubts. I will always choose to love you and choose you. You are my light,

My Pretty girl, My Aighttt



I love you, Aight. Wholeheartedly and completely. 💕✨`
  }
];

// =============================================
//  Modal Logic — no need to edit below
// =============================================

function openLetter(index) {
  const letter = letters[index];
  document.getElementById('letterTitle').textContent = letter.title;
  document.getElementById('letterBody').textContent = letter.content;
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLetter() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLetter();
});