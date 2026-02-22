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

You are enough. Exactly as you are right now, in this moment.

You are not too much. You are not too little. You are not a burden. You are not hard to love.

I chose you. I keep choosing you. Not because I have to, but because you make everything a little warmer, a little brighter, a little more worth it.

Whatever doubts crept in today I hope this letter chases them away. You are everything, pretty girl. Everything. 💗`
  },
  {
    title: "When I miss you",
    content: `Missing you feels like a song stuck in my head, sweet, a little aching, impossible to ignore.

I keep thinking about your laugh. The way you talk about the things you love. The way you make ordinary moments feel like something worth remembering.

Distance is hard. I won't pretend it isn't. But every time I miss you, it also reminds me how lucky I am to have someone worth missing this much.

Can't wait for the next time I get to be with you — or even just hear your voice. Until then, this letter is a little hug from me to you.

I miss you so much. 🌷`
  },
  {
    title: "Open when we're together officially",
    content: `hehe Hi bebe. 😊

If you're reading this, then we made it.You;re officially my BEBE And I just want to say, I knew. I think I knew for a while that this was where we were heading, and I'm so happy I was right.

You deserve to be loved loudly. To have someone who picks you every single day without question. And I want to be that person for you.

I will be doing my best to show up for you in the big moments and in the quiet ones. I promise to make you feel safe, cherished, and never alone.

Thank you for being my person.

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