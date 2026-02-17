import React, { useState } from "react";

const GOOGLE_FONTS = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');`;

const STYLES = `
* { margin: 0; padding: 0; box-sizing: border-box; }
:root {
  --cream: #FAF6EF; --warm: #F2E8D5; --brown: #5C3D2E;
  --rust: #C95D3F; --sage: #7A9E7E; --gold: #E8B84B; --dark: #2A1F1A;
  --card-shadow: 0 20px 60px rgba(92,61,46,0.18), 0 4px 16px rgba(92,61,46,0.1);
}
body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--dark); overflow: hidden; }
.app { width: 100vw; height: 100vh; display: flex; flex-direction: column; background: var(--cream); }

/* HEADER */
.header { display: flex; align-items: center; justify-content: space-between; padding: 18px 24px 12px; z-index: 10; flex-shrink: 0; }
.logo { font-family: 'Fraunces', serif; font-size: 26px; font-weight: 900; color: var(--brown); }
.logo span { color: var(--rust); }
.mode-toggle { display: flex; gap: 3px; background: var(--warm); border-radius: 20px; padding: 4px; }
.mode-btn { padding: 6px 11px; border-radius: 16px; border: none; font-family: 'DM Sans', sans-serif; font-size: 11px; font-weight: 600; cursor: pointer; transition: all 0.2s; background: transparent; color: var(--brown); white-space: nowrap; }
.mode-btn.active { background: var(--rust); color: white; box-shadow: 0 2px 8px rgba(201,93,63,0.3); }
.avatar-btn { width: 38px; height: 38px; border-radius: 50%; border: 2.5px solid var(--rust); cursor: pointer; background: var(--warm); display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }

/* NAV */
.nav { display: flex; justify-content: space-around; align-items: center; padding: 10px 0 16px; background: var(--cream); border-top: 1px solid rgba(92,61,46,0.08); position: absolute; bottom: 0; left: 0; right: 0; z-index: 10; }
.nav-btn { display: flex; flex-direction: column; align-items: center; gap: 3px; background: none; border: none; cursor: pointer; font-size: 10px; font-weight: 500; color: var(--brown); opacity: 0.45; transition: all 0.2s; padding: 4px 12px; font-family: 'DM Sans', sans-serif; }
.nav-btn.active { opacity: 1; color: var(--rust); }
.nav-icon { font-size: 22px; }

/* MAIN */
.main { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 8px 20px 80px; overflow: hidden; min-height: 0; }
.card-stack { position: relative; width: 100%; max-width: 360px; flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; }

/* DOG CARDS */
.dog-card { position: absolute; width: 100%; max-width: 360px; background: white; border-radius: 24px; box-shadow: var(--card-shadow); overflow: hidden; user-select: none; }

/* CAROUSEL */
.carousel { position: relative; width: 100%; height: 310px; overflow: hidden; }
.carousel-track { display: flex; height: 100%; transition: transform 0.3s cubic-bezier(0.4,0,0.2,1); }
.carousel-slide { min-width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 88px; position: relative; }
.slide-bg-owner { background: linear-gradient(140deg, #e8d5c4 0%, #d0a882 100%); }
.slide-bg-dog { background: linear-gradient(140deg, #d4e8d4 0%, #8cbb8c 100%); }
.slide-bg-together { background: linear-gradient(140deg, #e8e0c4 0%, #b8c880 100%); }
.slide-label { position: absolute; bottom: 12px; left: 12px; background: rgba(42,31,26,0.5); backdrop-filter: blur(8px); color: white; font-size: 11px; font-weight: 700; padding: 5px 11px; border-radius: 20px; letter-spacing: 0.4px; }
.adopt-badge { position: absolute; top: 12px; left: 12px; background: var(--sage); color: white; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; z-index: 4; }
.dots { position: absolute; top: 10px; left: 0; right: 0; display: flex; justify-content: center; gap: 5px; z-index: 4; pointer-events: none; }
.dot { height: 3px; border-radius: 2px; background: rgba(255,255,255,0.4); transition: all 0.2s; width: 22px; }
.dot.active { background: white; width: 34px; }
.tap-zones { position: absolute; inset: 0; display: flex; z-index: 3; }
.tap-zone { flex: 1; cursor: pointer; }
.swipe-yes { position: absolute; top: 20px; left: 14px; font-family: 'Fraunces', serif; font-size: 28px; font-weight: 900; color: var(--sage); border: 4px solid var(--sage); padding: 3px 12px; border-radius: 8px; transform: rotate(-15deg); pointer-events: none; z-index: 10; }
.swipe-no { position: absolute; top: 20px; right: 14px; font-family: 'Fraunces', serif; font-size: 28px; font-weight: 900; color: var(--rust); border: 4px solid var(--rust); padding: 3px 12px; border-radius: 8px; transform: rotate(15deg); pointer-events: none; z-index: 10; }

/* CARD BODY */
.card-body { padding: 16px 20px 18px; }
.card-name-row { display: flex; align-items: baseline; gap: 5px; flex-wrap: wrap; }
.card-owner-name { font-family: 'Fraunces', serif; font-size: 22px; font-weight: 700; color: var(--dark); }
.card-owner-age { font-size: 16px; font-weight: 400; color: var(--brown); opacity: 0.6; font-family: 'Fraunces', serif; }
.name-divider { font-family: 'Fraunces', serif; font-size: 20px; color: var(--brown); opacity: 0.25; margin: 0 2px; }
.card-dog-line { font-size: 13px; color: var(--brown); margin-top: 3px; display: flex; align-items: center; gap: 5px; }
.dog-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--rust); flex-shrink: 0; }
.card-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
.tag { background: var(--warm); color: var(--brown); font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 20px; }
.card-bio { font-size: 13.5px; line-height: 1.55; color: var(--dark); opacity: 0.73; margin-top: 9px; }
.card-dist { font-size: 12px; color: var(--brown); opacity: 0.45; margin-top: 7px; }

/* ACTIONS */
.actions { display: flex; gap: 20px; align-items: center; justify-content: center; margin-top: 14px; }
.action-btn { display: flex; align-items: center; justify-content: center; border: none; border-radius: 50%; cursor: pointer; transition: all 0.18s; box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
.action-btn.pass { width: 56px; height: 56px; background: white; color: var(--rust); font-size: 22px; }
.action-btn.like { width: 68px; height: 68px; background: var(--rust); color: white; font-size: 28px; }
.action-btn.super { width: 56px; height: 56px; background: white; color: var(--gold); font-size: 22px; }
.action-btn:hover { transform: scale(1.1); }
.action-btn:active { transform: scale(0.95); }

/* ── FOR YOU FEED ── */
.feed-wrap { width: 100%; max-width: 480px; height: 100%; overflow-y: auto; display: flex; flex-direction: column; }
.feed-wrap::-webkit-scrollbar { display: none; }

.stories-bar { display: flex; gap: 12px; overflow-x: auto; padding: 10px 14px 12px; background: white; border-bottom: 5px solid var(--cream); flex-shrink: 0; }
.stories-bar::-webkit-scrollbar { display: none; }
.story { display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer; flex-shrink: 0; }
.story-ring { width: 58px; height: 58px; border-radius: 50%; padding: 2.5px; background: linear-gradient(135deg, var(--rust) 0%, var(--gold) 100%); }
.story-ring.seen { background: rgba(92,61,46,0.18); }
.story-inner { width: 100%; height: 100%; border-radius: 50%; background: var(--warm); display: flex; align-items: center; justify-content: center; font-size: 26px; border: 2.5px solid white; }
.story-name { font-size: 10px; font-weight: 500; color: var(--brown); max-width: 58px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.feed-post { background: white; border-bottom: 5px solid var(--cream); }
.post-hdr { display: flex; align-items: center; gap: 10px; padding: 11px 14px; }
.post-av { width: 36px; height: 36px; border-radius: 50%; background: var(--warm); display: flex; align-items: center; justify-content: center; font-size: 18px; border: 2px solid var(--rust); flex-shrink: 0; }
.post-user { flex: 1; }
.post-handle { font-weight: 700; font-size: 13.5px; color: var(--dark); line-height: 1.2; }
.post-loc { font-size: 11px; color: var(--brown); opacity: 0.5; }
.post-more { font-size: 18px; color: var(--brown); opacity: 0.35; cursor: pointer; background: none; border: none; line-height: 1; padding: 4px; }

.post-img { width: 100%; aspect-ratio: 1/1; display: flex; align-items: center; justify-content: center; font-size: 100px; position: relative; }
.bg1 { background: linear-gradient(140deg,#e8d5c4,#c8947a); }
.bg2 { background: linear-gradient(140deg,#d4e8d4,#6aaa7a); }
.bg3 { background: linear-gradient(140deg,#e8e4c4,#c8b46a); }
.bg4 { background: linear-gradient(140deg,#d4dce8,#7a8ec8); }
.bg5 { background: linear-gradient(140deg,#e8d4dc,#c87a8a); }
.bg6 { background: linear-gradient(140deg,#d4e8e4,#6aaab4); }
.bg7 { background: linear-gradient(140deg,#e4d4e8,#9a7ac8); }
.bg8 { background: linear-gradient(140deg,#e8e8d4,#a8a86a); }
.country-pill { position: absolute; top: 10px; right: 10px; background: rgba(42,31,26,0.48); backdrop-filter: blur(8px); color: white; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 20px; }

.post-actions-row { display: flex; align-items: center; padding: 9px 12px 4px; gap: 12px; }
.pa-btn { background: none; border: none; cursor: pointer; font-size: 23px; line-height: 1; transition: transform 0.12s; padding: 2px; display: flex; }
.pa-btn:active { transform: scale(1.35); }
.pa-save { margin-left: auto; }

.post-likes { font-weight: 700; font-size: 13.5px; color: var(--dark); padding: 0 14px 3px; }
.post-caption { padding: 0 14px 3px; font-size: 13.5px; line-height: 1.45; color: var(--dark); }
.post-caption b { font-weight: 700; margin-right: 4px; }
.post-comment-peek { padding: 0 14px 2px; font-size: 13px; color: var(--dark); }
.post-comment-peek b { font-weight: 700; margin-right: 4px; }
.post-more-comments { padding: 0 14px 2px; font-size: 13px; color: var(--brown); opacity: 0.45; cursor: pointer; }
.post-time { padding: 1px 14px 10px; font-size: 10.5px; color: var(--brown); opacity: 0.35; text-transform: uppercase; letter-spacing: 0.3px; }
.post-comment-input-row { display: flex; align-items: center; gap: 9px; padding: 7px 14px 10px; border-top: 1px solid rgba(92,61,46,0.07); }
.my-av { width: 26px; height: 26px; border-radius: 50%; background: var(--warm); display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0; }
.c-input { flex: 1; background: none; border: none; outline: none; font-family: 'DM Sans', sans-serif; font-size: 13px; color: var(--dark); }
.c-input::placeholder { color: var(--brown); opacity: 0.38; }
.c-post { font-size: 13px; font-weight: 700; color: var(--rust); background: none; border: none; cursor: pointer; opacity: 0.7; }
.c-post:hover { opacity: 1; }

/* MODALS */
.overlay { position: fixed; inset: 0; background: rgba(42,31,26,0.85); display: flex; align-items: center; justify-content: center; z-index: 100; backdrop-filter: blur(4px); animation: fadeIn 0.2s ease; }
@keyframes fadeIn { from{opacity:0}to{opacity:1} }
.modal { background: var(--cream); border-radius: 28px; padding: 40px 28px; text-align: center; max-width: 310px; width: 90%; animation: popIn 0.35s cubic-bezier(0.34,1.56,0.64,1); }
@keyframes popIn { from{opacity:0;transform:scale(0.7)}to{opacity:1;transform:scale(1)} }
.modal-icon { font-size: 52px; margin-bottom: 6px; }
.modal-title { font-family: 'Fraunces', serif; font-size: 30px; font-weight: 900; color: var(--rust); }
.modal-sub { font-size: 14px; color: var(--brown); margin-top: 6px; opacity: 0.8; line-height: 1.55; }
.modal-avatars { display: flex; justify-content: center; gap: 14px; margin: 18px 0; align-items: center; }
.modal-avatar { width: 68px; height: 68px; border-radius: 50%; font-size: 36px; background: var(--warm); display: flex; align-items: center; justify-content: center; border: 3px solid var(--rust); }
.modal-btn { width: 100%; padding: 14px; border: none; border-radius: 16px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; margin-top: 8px; transition: all 0.18s; }
.modal-btn.primary { background: var(--rust); color: white; }
.modal-btn.secondary { background: var(--warm); color: var(--brown); margin-top: 10px; }
.modal-btn:hover { opacity: 0.9; transform: translateY(-1px); }

/* MESSAGES */
.scroll-view { width: 100%; max-width: 400px; overflow-y: auto; height: 100%; }
.scroll-view::-webkit-scrollbar { display: none; }
.sec-title { font-family: 'Fraunces', serif; font-size: 22px; font-weight: 700; color: var(--dark); margin-bottom: 14px; }
.matches-row { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 18px; }
.matches-row::-webkit-scrollbar { display: none; }
.mpill { display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer; }
.mpill-av { width: 58px; height: 58px; border-radius: 50%; font-size: 28px; background: var(--warm); display: flex; align-items: center; justify-content: center; border: 2.5px solid var(--rust); position: relative; }
.mpill-av.new::after { content:''; position:absolute; top:2px; right:2px; width:12px; height:12px; background:var(--sage); border-radius:50%; border:2px solid var(--cream); }
.mpill-name { font-size: 11px; font-weight: 500; color: var(--brown); max-width: 60px; text-align: center; }
.convo-list { display: flex; flex-direction: column; }
.convo { display: flex; gap: 12px; align-items: center; padding: 12px 6px; border-bottom: 1px solid rgba(92,61,46,0.07); cursor: pointer; border-radius: 10px; transition: background 0.15s; }
.convo:hover { background: var(--warm); }
.convo-av { width: 50px; height: 50px; border-radius: 50%; font-size: 26px; background: var(--warm); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.convo-info { flex: 1; min-width: 0; }
.convo-name { font-weight: 600; font-size: 15px; color: var(--dark); }
.convo-prev { font-size: 13px; color: var(--brown); opacity: 0.6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
.convo-time { font-size: 11px; color: var(--brown); opacity: 0.45; flex-shrink: 0; }

/* CHAT */
.chat-view { width: 100%; max-width: 400px; display: flex; flex-direction: column; height: 100%; }
.chat-hdr { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.back-btn { background: none; border: none; font-size: 22px; cursor: pointer; color: var(--brown); }
.chat-info { flex: 1; }
.chat-name { font-family: 'Fraunces', serif; font-size: 17px; font-weight: 700; }
.chat-status { font-size: 12px; color: var(--sage); }
.plan-btn { background: var(--rust); color: white; border: none; border-radius: 20px; padding: 7px 14px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif; white-space: nowrap; }
.msgs { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 9px; padding-bottom: 10px; }
.msgs::-webkit-scrollbar { display: none; }
.msg { max-width: 74%; padding: 10px 14px; border-radius: 18px; font-size: 14px; line-height: 1.45; }
.msg.them { background: var(--warm); color: var(--dark); align-self: flex-start; border-bottom-left-radius: 4px; }
.msg.me { background: var(--rust); color: white; align-self: flex-end; border-bottom-right-radius: 4px; }
.msg-date { font-size: 11px; text-align: center; color: var(--brown); opacity: 0.45; margin: 4px 0; }
.input-row { display: flex; gap: 9px; align-items: center; }
.msg-input { flex: 1; background: var(--warm); border: none; border-radius: 24px; padding: 12px 18px; font-family: 'DM Sans', sans-serif; font-size: 14px; color: var(--dark); outline: none; }
.msg-input::placeholder { color: var(--brown); opacity: 0.4; }
.send-btn { width: 44px; height: 44px; border-radius: 50%; background: var(--rust); color: white; border: none; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; }

/* PROFILE */
.profile-view { width: 100%; max-width: 400px; overflow-y: auto; height: 100%; }
.profile-view::-webkit-scrollbar { display: none; }
.profile-card { background: white; border-radius: 24px; overflow: hidden; box-shadow: var(--card-shadow); margin-bottom: 14px; }
.profile-img { height: 180px; background: linear-gradient(140deg, #e8d5c4, #d0a882); display: flex; align-items: center; justify-content: center; font-size: 72px; position: relative; }
.add-photos-btn { position: absolute; bottom: 10px; right: 10px; background: var(--rust); color: white; font-size: 11px; font-weight: 700; padding: 5px 11px; border-radius: 20px; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; }
.profile-body { padding: 18px 20px; }
.profile-name { font-family: 'Fraunces', serif; font-size: 26px; font-weight: 900; }
.profile-edit { float: right; background: var(--warm); border: none; border-radius: 20px; padding: 7px 16px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600; color: var(--brown); cursor: pointer; }
.profile-sub { font-size: 13px; color: var(--brown); opacity: 0.65; margin-top: 3px; }
.stat-row { display: flex; gap: 10px; margin-top: 14px; }
.stat { flex: 1; background: var(--warm); border-radius: 14px; padding: 11px; text-align: center; }
.stat-n { font-family: 'Fraunces', serif; font-size: 22px; font-weight: 700; color: var(--rust); }
.stat-l { font-size: 11px; color: var(--brown); opacity: 0.6; margin-top: 2px; }
.photo-prompt { background: white; border-radius: 20px; box-shadow: 0 2px 12px rgba(92,61,46,0.07); padding: 18px; margin-bottom: 12px; border: 2px dashed rgba(201,93,63,0.25); }
.pp-title { font-weight: 700; font-size: 15px; margin-bottom: 5px; }
.pp-sub { font-size: 13px; color: var(--brown); opacity: 0.68; line-height: 1.5; }
.photo-slots { display: flex; gap: 8px; margin-top: 12px; }
.slot { flex: 1; height: 76px; border-radius: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; gap: 3px; font-size: 10px; font-weight: 600; color: var(--brown); }
.slot.empty { background: var(--warm); border: 1.5px dashed rgba(92,61,46,0.2); opacity: 0.65; }
.slot.filled { font-size: 28px; opacity: 1; }
.slot.owner { background: linear-gradient(140deg,#e8d5c4,#d0a882); }
.slot.dog { background: linear-gradient(140deg,#d4e8d4,#8cbb8c); }
.slot.both { background: linear-gradient(140deg,#e8e0c4,#b8c880); }
.slot-plus { font-size: 20px; opacity: 0.4; }
.settings-box { background: white; border-radius: 20px; box-shadow: 0 2px 12px rgba(92,61,46,0.07); overflow: hidden; margin-bottom: 10px; }
.sitem { display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-bottom: 1px solid rgba(92,61,46,0.06); cursor: pointer; }
.sitem:last-child { border-bottom: none; }
.slabel { font-size: 15px; color: var(--dark); }
.sval { font-size: 14px; color: var(--brown); opacity: 0.6; }

/* SCHEDULE MODAL */
.sched-modal { background: var(--cream); border-radius: 28px; padding: 30px 22px; max-width: 310px; width: 90%; animation: popIn 0.3s cubic-bezier(0.34,1.56,0.64,1); }
.sched-title { font-family: 'Fraunces', serif; font-size: 22px; font-weight: 700; margin-bottom: 14px; }
.sched-opt { display: flex; align-items: center; gap: 12px; padding: 13px 16px; background: white; border-radius: 14px; margin-bottom: 9px; cursor: pointer; border: 2px solid transparent; transition: all 0.15s; }
.sched-opt:hover { border-color: var(--rust); }
.sopt-icon { font-size: 26px; }
.sopt-label { font-weight: 600; font-size: 15px; }
.sopt-sub { font-size: 12px; color: var(--brown); opacity: 0.6; }

.empty-state { text-align: center; padding: 48px 20px; }
.empty-emoji { font-size: 64px; margin-bottom: 14px; }
.empty-title { font-family: 'Fraunces', serif; font-size: 22px; font-weight: 700; color: var(--brown); }
.empty-sub { font-size: 14px; color: var(--brown); opacity: 0.55; margin-top: 8px; }
`;

// ── DATA ──────────────────────────────────────────────────

const PLAY_PROFILES = [
  { id:1, ownerName:"Jamie", ownerAge:28, dogName:"Biscuit", dogAge:"2y", dogBreed:"Golden Retriever", ownerEmoji:"👩", dogEmoji:"🐕", slides:["owner","dog","together"], tags:["Coffee lover ☕","Loves fetch","Weekend hiker 🥾"], bio:"Big dog energy, gentle human. Looking for someone whose dog can keep up with Biscuit — and who might want coffee after the park run 😅", dist:"1.2 miles away" },
  { id:2, ownerName:"Alex", ownerAge:31, dogName:"Luna", dogAge:"4y", dogBreed:"Border Collie", ownerEmoji:"🧑", dogEmoji:"🐩", slides:["owner","dog"], tags:["Trail runner 🏃","Agility trained","Dog park regular"], bio:"We're both overachievers. Luna holds 3 agility titles. A playdate with us is basically cardio — you've been warned.", dist:"2.8 miles away" },
  { id:3, ownerName:"Morgan", ownerAge:26, dogName:"Mochi", dogAge:"1y", dogBreed:"Shiba Inu", ownerEmoji:"🧑", dogEmoji:"🐶", slides:["owner","dog","together"], tags:["WFH 💻","Mochi is chaotic neutral","Brunch person 🥂"], bio:"Mochi runs my life and I've accepted it. If your dog has strong opinions and questionable manners, they'll get along great.", dist:"0.7 miles away" },
  { id:4, ownerName:"Riley", ownerAge:34, dogName:"Tank", dogAge:"3y", dogBreed:"French Bulldog", ownerEmoji:"👩", dogEmoji:"🐾", slides:["owner","dog"], tags:["Slow walker 🌿","Tank hates cardio","Bookworm 📚"], bio:"Looking for a low-key park hang, not a 5K. Tank is a confirmed couch philosopher and I love a good bench.", dist:"3.1 miles away" },
];

const ADOPT_PROFILES = [
  { id:10, ownerName:"Happy Tails Rescue", ownerAge:null, dogName:"Rusty", dogAge:"5y", dogBreed:"Lab Mix", ownerEmoji:"🏠", dogEmoji:"🦮", slides:["dog","together"], tags:["House-trained","Good with cats","Car ride lover"], bio:"Rusty is a sweet senior surrendered when his owner relocated. He's calm, gentle, and just needs a couch and a person.", dist:"Happy Tails Rescue" },
  { id:11, ownerName:"City Shelter", ownerAge:null, dogName:"Pepper", dogAge:"8mo", dogBreed:"Beagle Mix", ownerEmoji:"🏥", dogEmoji:"🐕‍🦺", slides:["dog"], tags:["Puppy energy","Needs training","Loves everyone"], bio:"Found as a stray at 3 months. Pepper became the shelter's chaos manager and is ready for her forever home.", dist:"City Animal Shelter" },
];

const INIT_POSTS = [
  { id:1, handle:"jess_and_otto", dogName:"Otto", location:"Berlin, 🇩🇪", emoji:"🐕", bg:"bg1", likes:1842, liked:false, caption:"Sunday zoomies hit different when you have a whole park to yourself 🌿 #GoldenHour #DogLife", comments:[{user:"pawdate_official",text:"We're obsessed 🐾"},{user:"carlotta.hund",text:"Otto ist ein König 👑"}], saved:false, time:"3 hours ago" },
  { id:2, handle:"mochi.shiba.irl", dogName:"Mochi", location:"Tokyo, 🇯🇵", emoji:"🐶", bg:"bg3", likes:4201, liked:false, caption:"Mochi judging everyone who walks by. As is tradition. 🙄 #ShibaInu #MuchWow", comments:[{user:"dogmom.au",text:"The STARE 💀"},{user:"shibalover99",text:"He is everything"}], saved:false, time:"5 hours ago" },
  { id:3, handle:"luna_bordercollie", dogName:"Luna", location:"Sydney, 🇦🇺", emoji:"🐩", bg:"bg2", likes:2938, liked:false, caption:"Beach day ✅ Sand everywhere ✅ Zero regrets ✅ Luna agrees. #BorderCollie #BeachDog", comments:[{user:"surfdog_nz",text:"She's flying!!"},{user:"alex.pawdate",text:"This is us every weekend 🌊"}], saved:false, time:"8 hours ago" },
  { id:4, handle:"tank.frenchie", dogName:"Tank", location:"Paris, 🇫🇷", emoji:"🐾", bg:"bg5", likes:3105, liked:false, caption:"Café culture? We have it. Tank insisted on the croissant. I let him have it. #Frenchie #ParisDog", comments:[{user:"frenchbulldog.fan",text:"C'est magnifique 🥐"},{user:"riley.pawdate",text:"He deserved it honestly"}], saved:false, time:"12 hours ago" },
  { id:5, handle:"nala.goldenretr", dogName:"Nala", location:"Toronto, 🇨🇦", emoji:"🐕", bg:"bg6", likes:5620, liked:false, caption:"First snow of the year and Nala forgot how legs work ❄️ We were out there for 2 hours #GoldenRetriever #SnowDay", comments:[{user:"canadiandog",text:"The chaos 😭"},{user:"winters.pet",text:"This is the most relatable thing I've ever seen"}], saved:false, time:"1 day ago" },
  { id:6, handle:"biscuit.golden.pa", dogName:"Biscuit", location:"Philadelphia, 🇺🇸", emoji:"🐕", bg:"bg8", likes:987, liked:false, caption:"Biscuit found the biggest stick in the park and refused to drop it for 45 minutes. We are proud. 🌳 #FetchObsessed #GoldenMom", comments:[{user:"jamie.pawdate",text:"The determination 😂"},{user:"philly.dogs",text:"A king walks among us"}], saved:false, time:"2 days ago" },
];

const STORIES = [
  { name:"Biscuit", emoji:"🐕", seen:false },
  { name:"Otto", emoji:"🐕", seen:false },
  { name:"Mochi", emoji:"🐶", seen:true },
  { name:"Luna", emoji:"🐩", seen:false },
  { name:"Nala", emoji:"🐕", seen:true },
  { name:"Tank", emoji:"🐾", seen:false },
  { name:"Pepper", emoji:"🐕‍🦺", seen:true },
];

const INIT_CONVOS = [
  { id:1, ownerName:"Jamie", dogName:"Biscuit", emoji:"👩", time:"2m", preview:"Haha they would be SO chaotic together 😂", msgs:[
    {id:1,text:"Okay a Golden + Golden playdate is literally the law",from:"them"},
    {id:2,text:"It really should be. When are you free?",from:"me"},
    {id:3,text:"Haha they would be SO chaotic together 😂",from:"them"},
  ]},
  { id:2, ownerName:"Alex", dogName:"Luna", emoji:"🧑", time:"1h", preview:"Riverside Park Saturday morning?", msgs:[
    {id:1,text:"Luna's been giving me the eyes — she needs a playdate",from:"them"},
    {id:2,text:"Same! I'm free this weekend",from:"me"},
    {id:3,text:"Riverside Park Saturday morning?",from:"them"},
  ]},
];

// ── HELPERS ───────────────────────────────────────────────
const slideBg = t => ({ owner:"slide-bg-owner", dog:"slide-bg-dog", together:"slide-bg-together" }[t]);
const slideEmoji = (t, p) => t==="owner" ? p.ownerEmoji : t==="dog" ? p.dogEmoji : `${p.ownerEmoji}${p.dogEmoji}`;
const slideLabel = (t, p) => t==="owner" ? `📸 ${p.ownerName}` : t==="dog" ? `🐾 ${p.dogName}` : `🐾 ${p.ownerName} & ${p.dogName}`;

// ── COMPONENTS ────────────────────────────────────────────

function FeedPost({ post, onLike, onSave }) {
  const [commentText, setCommentText] = useState("");
  return (
    <div className="feed-post">
      <div className="post-hdr">
        <div className="post-av">{post.emoji}</div>
        <div className="post-user">
          <div className="post-handle">{post.handle}</div>
          <div className="post-loc">📍 {post.location}</div>
        </div>
        <button className="post-more">···</button>
      </div>
      <div className={`post-img ${post.bg}`}>
        {post.emoji}
        <div className="country-pill">{post.location.split(", ")[1]}</div>
      </div>
      <div className="post-actions-row">
        <button className="pa-btn" onClick={() => onLike(post.id)}>
          {post.liked ? "❤️" : "🤍"}
        </button>
        <button className="pa-btn">💬</button>
        <button className="pa-btn">↗️</button>
        <button className="pa-btn pa-save" onClick={() => onSave(post.id)}>
          {post.saved ? "🔖" : "🏷️"}
        </button>
      </div>
      <div className="post-likes">{post.liked ? post.likes + 1 : post.likes} likes</div>
      <div className="post-caption"><b>{post.handle}</b>{post.caption}</div>
      {post.comments.length > 1 && <div className="post-more-comments">View all {post.comments.length} comments</div>}
      {post.comments.slice(0,1).map((c,i) => (
        <div key={i} className="post-comment-peek"><b>{c.user}</b>{c.text}</div>
      ))}
      <div className="post-time">{post.time}</div>
      <div className="post-comment-input-row">
        <div className="my-av">👩</div>
        <input className="c-input" placeholder={`Comment as sarah_and_bella...`} value={commentText} onChange={e => setCommentText(e.target.value)} />
        {commentText && <button className="c-post" onClick={() => setCommentText("")}>Post</button>}
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────
export default function PawDate() {
  const [tab, setTab] = useState("discover");
  const [mode, setMode] = useState("play");
  const [playCards, setPlayCards] = useState(PLAY_PROFILES);
  const [adoptCards, setAdoptCards] = useState(ADOPT_PROFILES);
  const [slideIdx, setSlideIdx] = useState({});
  const [showMatch, setShowMatch] = useState(null);
  const [convos, setConvos] = useState(INIT_CONVOS);
  const [activeChat, setActiveChat] = useState(null);
  const [msgInput, setMsgInput] = useState("");
  const [showSched, setShowSched] = useState(false);
  const [drag, setDrag] = useState({ on:false, x:0, y:0, sx:0, sy:0 });
  const [posts, setPosts] = useState(INIT_POSTS);
  const [stories, setStories] = useState(STORIES);

  const cards = mode === "play" ? playCards : adoptCards;
  const top = cards[0];
  const slide = top ? (slideIdx[top.id] ?? 0) : 0;

  const goSlide = dir => {
    if (!top) return;
    setSlideIdx(p => ({ ...p, [top.id]: Math.max(0, Math.min(top.slides.length - 1, (p[top.id] ?? 0) + dir)) }));
  };

  const doSwipe = dir => {
    if (!top) return;
    if (dir === "right") {
      setShowMatch(top);
      setConvos(p => [{ id:Date.now(), ownerName:top.ownerName, dogName:top.dogName, emoji:top.ownerEmoji, time:"now", preview:`You matched! Say hi 👋`, msgs:[{id:1,text:`You matched with ${top.ownerName} & ${top.dogName}! Say hi 👋`,from:"them"}] }, ...p]);
    }
    if (mode === "play") setPlayCards(p => p.slice(1));
    else setAdoptCards(p => p.slice(1));
    setSlideIdx(p => { const n={...p}; delete n[top.id]; return n; });
  };

  const onDown = e => setDrag({ on:true, x:0, y:0, sx:e.clientX, sy:e.clientY });
  const onMove = e => { if (!drag.on) return; setDrag(p => ({ ...p, x:e.clientX-p.sx, y:e.clientY-p.sy })); };
  const onUp = () => {
    if (!drag.on) return;
    if (Math.abs(drag.x) > 80) doSwipe(drag.x > 0 ? "right" : "left");
    setDrag({ on:false, x:0, y:0, sx:0, sy:0 });
  };

  const sendMsg = () => {
    if (!msgInput.trim() || !activeChat) return;
    const m = { id:Date.now(), text:msgInput, from:"me" };
    setConvos(p => p.map(c => c.id===activeChat.id ? { ...c, preview:msgInput, msgs:[...c.msgs, m] } : c));
    setActiveChat(p => ({ ...p, msgs:[...p.msgs, m] }));
    setMsgInput("");
  };

  const toggleLike = id => setPosts(p => p.map(post => post.id===id ? { ...post, liked:!post.liked } : post));
  const toggleSave = id => setPosts(p => p.map(post => post.id===id ? { ...post, saved:!post.saved } : post));

  const rot = drag.x * 0.07;
  const yesOp = Math.min(drag.x / 80, 1);
  const noOp  = Math.min(-drag.x / 80, 1);

  return (
    <>
      <style>{GOOGLE_FONTS}{STYLES}</style>
      <div className="app" onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}>

        {/* HEADER */}
        <div className="header">
          <div className="logo">Paw<span>Date</span> 🐾</div>
          {tab === "discover" && (
            <div className="mode-toggle">
              <button className={`mode-btn ${mode==="play"?"active":""}`} onClick={()=>setMode("play")}>Playdates</button>
              <button className={`mode-btn ${mode==="foryou"?"active":""}`} onClick={()=>setMode("foryou")}>For You</button>
              <button className={`mode-btn ${mode==="adopt"?"active":""}`} onClick={()=>setMode("adopt")}>Adopt</button>
            </div>
          )}
          <div className="avatar-btn" onClick={()=>setTab("profile")}>👩</div>
        </div>

        <div className="main">

          {/* ── PLAYDATES / ADOPT ── */}
          {tab === "discover" && mode !== "foryou" && (
            <>
              <div className="card-stack">
                {!top && <div className="empty-state"><div className="empty-emoji">🐾</div><div className="empty-title">You've seen everyone!</div><div className="empty-sub">Check back soon for more pups near you</div></div>}

                {cards.slice(1,3).map((c,i) => (
                  <div key={c.id} className="dog-card" style={{ transform:`scale(${0.96-i*0.02}) translateY(${(i+1)*10}px)`, zIndex:2-i, transition:"transform 0.3s" }}>
                    <div style={{ height:310, display:"flex", alignItems:"center", justifyContent:"center", fontSize:80, background:"linear-gradient(140deg,#e8d5c4,#d0a882)" }}>{c.ownerEmoji}</div>
                    <div style={{ padding:"14px 18px" }}>
                      <div style={{ fontFamily:"Fraunces,serif", fontSize:18, fontWeight:700 }}>{c.ownerName}{c.ownerAge?`, ${c.ownerAge}`:""} · {c.dogName}, {c.dogAge}</div>
                    </div>
                  </div>
                ))}

                {top && (
                  <div className="dog-card" onMouseDown={onDown} style={{ zIndex:5, cursor:"grab", transform:drag.on?`translate(${drag.x}px,${drag.y*0.15}px) rotate(${rot}deg)`:"translate(0,0) rotate(0deg)", transition:drag.on?"none":"transform 0.35s cubic-bezier(0.34,1.56,0.64,1)" }}>
                    <div className="carousel">
                      {mode==="adopt" && <div className="adopt-badge">🏠 Adopt Me</div>}
                      <div className="dots">{top.slides.map((_,i)=><div key={i} className={`dot ${i===slide?"active":""}`}/>)}</div>
                      <div className="carousel-track" style={{ transform:`translateX(-${slide*100}%)` }}>
                        {top.slides.map((t,i)=>(
                          <div key={i} className={`carousel-slide ${slideBg(t)}`}>
                            <div style={{ fontSize:t==="together"?58:82 }}>{slideEmoji(t,top)}</div>
                            <div className="slide-label">{slideLabel(t,top)}</div>
                          </div>
                        ))}
                      </div>
                      <div className="tap-zones">
                        <div className="tap-zone" onClick={()=>goSlide(-1)}/>
                        <div className="tap-zone" onClick={()=>goSlide(1)}/>
                      </div>
                    </div>
                    <div className="swipe-yes" style={{opacity:yesOp}}>WOOF!</div>
                    <div className="swipe-no" style={{opacity:noOp}}>PASS</div>
                    <div className="card-body">
                      <div className="card-name-row">
                        <span className="card-owner-name">{top.ownerName}</span>
                        {top.ownerAge && <span className="card-owner-age">{top.ownerAge}</span>}
                        {top.ownerAge && <span className="name-divider">·</span>}
                        <span className="card-owner-name">{top.dogName}</span>
                        <span className="card-owner-age">{top.dogAge}</span>
                      </div>
                      <div className="card-dog-line"><span className="dog-dot"/>{top.dogBreed}</div>
                      <div className="card-tags">{top.tags.map(t=><span key={t} className="tag">{t}</span>)}</div>
                      <div className="card-bio">{top.bio}</div>
                      <div className="card-dist">📍 {top.dist}</div>
                    </div>
                  </div>
                )}
              </div>

              {top && (
                <div className="actions">
                  <button className="action-btn pass" onClick={()=>doSwipe("left")}>✕</button>
                  <button className="action-btn like" onClick={()=>doSwipe("right")}>🐾</button>
                  <button className="action-btn super" onClick={()=>doSwipe("right")}>⭐</button>
                </div>
              )}
            </>
          )}

          {/* ── FOR YOU FEED ── */}
          {tab === "discover" && mode === "foryou" && (
            <div className="feed-wrap">
              {/* Stories */}
              <div className="stories-bar">
                {stories.map((s,i) => (
                  <div key={i} className="story" onClick={()=>setStories(p=>p.map((st,j)=>j===i?{...st,seen:true}:st))}>
                    <div className={`story-ring ${s.seen?"seen":""}`}>
                      <div className="story-inner">{s.emoji}</div>
                    </div>
                    <div className="story-name">{s.name}</div>
                  </div>
                ))}
              </div>
              {/* Posts */}
              {posts.map(post => (
                <FeedPost key={post.id} post={post} onLike={toggleLike} onSave={toggleSave} />
              ))}
            </div>
          )}

          {/* ── MESSAGES ── */}
          {tab === "messages" && !activeChat && (
            <div className="scroll-view">
              <div className="sec-title">Matches</div>
              <div className="matches-row">
                {convos.map(c=>(
                  <div key={c.id} className="mpill" onClick={()=>setActiveChat(c)}>
                    <div className={`mpill-av ${c.time==="now"?"new":""}`}>{c.emoji}</div>
                    <div className="mpill-name">{c.ownerName}</div>
                  </div>
                ))}
              </div>
              <div className="sec-title">Messages</div>
              <div className="convo-list">
                {convos.map(c=>(
                  <div key={c.id} className="convo" onClick={()=>setActiveChat(c)}>
                    <div className="convo-av">{c.emoji}</div>
                    <div className="convo-info">
                      <div className="convo-name">{c.ownerName} <span style={{fontWeight:400,fontSize:13,opacity:0.6}}>& {c.dogName}</span></div>
                      <div className="convo-prev">{c.preview}</div>
                    </div>
                    <div className="convo-time">{c.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── CHAT ── */}
          {tab === "messages" && activeChat && (
            <div className="chat-view">
              <div className="chat-hdr">
                <button className="back-btn" onClick={()=>setActiveChat(null)}>←</button>
                <div className="convo-av" style={{width:44,height:44,fontSize:22,flexShrink:0}}>{activeChat.emoji}</div>
                <div className="chat-info">
                  <div className="chat-name">{activeChat.ownerName} & {activeChat.dogName}</div>
                  <div className="chat-status">● Online</div>
                </div>
                <button className="plan-btn" onClick={()=>setShowSched(true)}>📅 Plan meetup</button>
              </div>
              <div className="msgs">
                <div className="msg-date">Today</div>
                {activeChat.msgs.map(m=><div key={m.id} className={`msg ${m.from}`}>{m.text}</div>)}
              </div>
              <div className="input-row">
                <input className="msg-input" placeholder="Say something..." value={msgInput} onChange={e=>setMsgInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMsg()} />
                <button className="send-btn" onClick={sendMsg}>↑</button>
              </div>
            </div>
          )}

          {/* ── PROFILE ── */}
          {tab === "profile" && (
            <div className="profile-view">
              <div className="profile-card">
                <div className="profile-img">👩🐕<button className="add-photos-btn">📸 Add photos</button></div>
                <div className="profile-body">
                  <button className="profile-edit">Edit profile</button>
                  <div className="profile-name">Sarah, 29 & Bella</div>
                  <div className="profile-sub">Golden Retriever · 3y · Philadelphia, PA</div>
                  <div className="card-tags" style={{marginTop:10}}>
                    <span className="tag">Dog park enthusiast</span>
                    <span className="tag">Bella loves fetch</span>
                    <span className="tag">Morning person ☀️</span>
                  </div>
                  <div className="stat-row">
                    <div className="stat"><div className="stat-n">12</div><div className="stat-l">Matches</div></div>
                    <div className="stat"><div className="stat-n">4</div><div className="stat-l">Playdates</div></div>
                    <div className="stat"><div className="stat-n">⭐ 4.9</div><div className="stat-l">Rating</div></div>
                  </div>
                </div>
              </div>
              <div className="photo-prompt">
                <div className="pp-title">📸 Add photos of you & Bella</div>
                <div className="pp-sub">Profiles with owner photos get 3× more matches. Show your face — people are here for the whole package! 🐾</div>
                <div className="photo-slots">
                  <div className="slot filled owner">👩<span style={{fontSize:10,marginTop:2}}>You</span></div>
                  <div className="slot filled dog">🐕<span style={{fontSize:10,marginTop:2}}>Bella</span></div>
                  <div className="slot filled both" style={{fontSize:22}}>👩🐕<span style={{fontSize:10}}>Together</span></div>
                  <div className="slot empty"><span className="slot-plus">+</span>Add more</div>
                </div>
              </div>
              <div className="settings-box">
                <div className="sitem"><span className="slabel">Max distance</span><span className="sval">10 miles →</span></div>
                <div className="sitem"><span className="slabel">Show my age</span><span className="sval">On →</span></div>
                <div className="sitem"><span className="slabel">Interested in</span><span className="sval">Everyone →</span></div>
                <div className="sitem"><span className="slabel">Dog size preference</span><span className="sval">Any →</span></div>
              </div>
              <div className="settings-box">
                <div className="sitem"><span className="slabel">Notifications</span><span className="sval">On →</span></div>
                <div className="sitem"><span className="slabel">Privacy</span><span className="sval">→</span></div>
                <div className="sitem"><span className="slabel" style={{color:"var(--rust)"}}>Sign Out</span><span className="sval">→</span></div>
              </div>
            </div>
          )}
        </div>

        {/* NAV */}
        <div className="nav">
          <button className={`nav-btn ${tab==="discover"?"active":""}`} onClick={()=>setTab("discover")}><span className="nav-icon">🐾</span>Discover</button>
          <button className={`nav-btn ${tab==="messages"?"active":""}`} onClick={()=>setTab("messages")}><span className="nav-icon">💬</span>Messages</button>
          <button className={`nav-btn ${tab==="profile"?"active":""}`} onClick={()=>setTab("profile")}><span className="nav-icon">👩</span>Profile</button>
        </div>

        {/* MATCH MODAL */}
        {showMatch && (
          <div className="overlay" onClick={()=>setShowMatch(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="modal-icon">🐾</div>
              <div className="modal-title">{showMatch.ownerAge?"It's a Match!":"Interest Sent!"}</div>
              <div className="modal-sub">{showMatch.ownerAge?`You and ${showMatch.ownerName} both swiped right. Bella and ${showMatch.dogName} are going to be best friends.`:`The shelter will reach out about ${showMatch.dogName} soon 🏠`}</div>
              <div className="modal-avatars">
                <div className="modal-avatar">👩</div>
                <span style={{fontSize:22}}>❤️</span>
                <div className="modal-avatar">{showMatch.ownerEmoji}</div>
              </div>
              <button className="modal-btn primary" onClick={()=>{setShowMatch(null);setTab("messages");}}>Send a Message</button>
              <button className="modal-btn secondary" onClick={()=>setShowMatch(null)}>Keep Swiping</button>
            </div>
          </div>
        )}

        {/* SCHEDULE MODAL */}
        {showSched && (
          <div className="overlay" onClick={()=>setShowSched(false)}>
            <div className="sched-modal" onClick={e=>e.stopPropagation()}>
              <div className="sched-title">Plan a Meetup 📅</div>
              {[
                {icon:"🌳",label:"Dog Park",sub:"Let the pups run free off-leash"},
                {icon:"☕",label:"Dog-Friendly Café",sub:"Coffee for you, sniffs for them"},
                {icon:"🦮",label:"Leash Walk",sub:"Explore the neighborhood together"},
                {icon:"🏡",label:"Backyard Hang",sub:"Low-key, BYO treats"},
              ].map(o=>(
                <div key={o.label} className="sched-opt" onClick={()=>setShowSched(false)}>
                  <div className="sopt-icon">{o.icon}</div>
                  <div><div className="sopt-label">{o.label}</div><div className="sopt-sub">{o.sub}</div></div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </>
  );
}
