// Load posts from Firestore
db.collection('posts')
  .orderBy('timestamp', 'desc')
  .onSnapshot((snapshot) => {
    feed.innerHTML = '';
    snapshot.forEach((doc) => {
      const data = doc.data();
      const postHTML = `
        <div class="post">
          <div class="post-header">
            <img src="images/user.png" class="profile-pic" alt="User" />
            <span class="username">${data.username}</span>
          </div>
          <img src="${data.imageURL}" class="post-image" alt="Post" />
          <div class="post-actions">❤️ 💬</div>
          <div class="caption">
            <strong>${data.username}</strong> ${data.caption}
          </div>
        </div>
      `;
      feed.insertAdjacentHTML('beforeend', postHTML);
    });
  });


  function setActiveNav(index) {
  document.querySelectorAll('.bottom-nav div').forEach((el, i) => {
    el.style.color = i === index ? 'yellow' : 'white';
  });
}

document.querySelectorAll('.bottom-nav div')[1].addEventListener('click', () => {
  document.querySelector('.reels').style.display = 'block';
  document.querySelector('.feed').style.display = 'none';
  document.querySelector('.upload-box').style.display = 'none';
  setActiveNav(1);
  window.scrollTo(0, 0);
});

document.querySelectorAll('.bottom-nav div')[0].addEventListener('click', () => {
  document.querySelector('.reels').style.display = 'none';
  document.querySelector('.feed').style.display = 'block';
  document.querySelector('.upload-box').style.display = 'block';
  setActiveNav(0);
  window.scrollTo(0, 0);
});
function uploadReel() {
  const file = document.getElementById('reelInput').files[0];
  if (!file) {
    alert("Please choose a video");
    return;
  }

  const reelRef = storage.ref('reels/' + Date.now() + '-' + file.name);
  reelRef.put(file).then(snapshot => {
    snapshot.ref.getDownloadURL().then(url => {
      db.collection("reels").add({
        username: "aman_koli",
        videoURL: url,
        likes: 0, // ✅ LIKE field added
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
      }).then(() => {
        alert("Reel uploaded successfully!");
        document.getElementById('reelInput').value = '';
      });
    });
  });
}


function toggleLike() {
  alert("You liked this moment!");
}

function openProfile() {
  window.location.href = 'profile.html'; // or load modal
}

function scrollToPost() {
  document.querySelector('.upload-box').scrollIntoView({ behavior: 'smooth' });
}

function scrollToMoments() {
  document.getElementById('momentsContainer').scrollIntoView({ behavior: 'smooth' });
}
