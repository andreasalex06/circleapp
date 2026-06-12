const currentUser = {
  name: "Andreas Alex",
  username: "@andreasalex",
  avatar: "/profile.png",
  cover:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  bio: "Semoga lulus stage 1 amin",
  following: "482",
  followers: "1.2K",
  posts: "24",
  photos: "18",
  location: "Jakarta, Indonesia",
  joined: "June 2026",
};

const suggestedUsers = [
  {
    name: "Nadia Putri",
    username: "@nadiaputri",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Raka Pratama",
    username: "@rakapratama",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Maya Sari",
    username: "@mayasari",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
  },
];

const defaultPosts = [
  {
    content: "Hidup yang tidak dipertaruhkan tidak akan dimenangkan.",
    id: "post-maya-001",
    likes: 38,
    replies: 12,
    timestamp: new Date(Date.now() - 1000 * 60 * 48).toISOString(),
    user: suggestedUsers[2],
  },
  {
    content: "Kira-kira 2045 nanti indonesia bagaimana ya gaes?",
    id: "post-raka-001",
    likes: 24,
    replies: 7,
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    user: suggestedUsers[1],
  },
  {
    content: "Terkadang kita butuh turun dulu untuk terbang lebih tinggi lagi.",
    id: "post-nadia-001",
    likes: 56,
    replies: 15,
    timestamp: new Date(Date.now() - 1000 * 60 * 32).toISOString(),
    user: suggestedUsers[0],
  },
];

const storageKey = "circleapp_posts";
const postForm = document.querySelector("#postForm");
const postInput = document.querySelector("#postInput");
const postAlert = document.querySelector("#postAlert");
const postList = document.querySelector("#postList");
const suggestedUsersContainer = document.querySelector("#suggestedUsers");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menuBackdrop = document.querySelector("[data-menu-backdrop]");
const sidebarLinks = document.querySelectorAll(".sidebar-left a");

let posts = loadPosts();
savePosts();

function loadPosts() {
  const savedPosts = localStorage.getItem(storageKey);

  if (!savedPosts) {
    return sortPostsByNewest(defaultPosts);
  }

  try {
    const parsedPosts = JSON.parse(savedPosts);
    if (!Array.isArray(parsedPosts)) {
      return defaultPosts;
    }

    const normalizedPosts = parsedPosts.map(normalizePost);
    const savedPostIds = normalizedPosts.map((post) => post.id);
    const missingDefaultPosts = defaultPosts.filter(
      (post) => !savedPostIds.includes(post.id),
    );

    return sortPostsByNewest([...normalizedPosts, ...missingDefaultPosts]);
  } catch {
    return sortPostsByNewest(defaultPosts);
  }
}

function savePosts() {
  localStorage.setItem(storageKey, JSON.stringify(posts));
}

function sortPostsByNewest(postItems) {
  return [...postItems].sort(
    (firstPost, secondPost) =>
      new Date(secondPost.timestamp) - new Date(firstPost.timestamp),
  );
}

function normalizePost(post) {
  return {
    content: post.content || "",
    id: post.id || createPostId(),
    likes: Number.isFinite(Number(post.likes)) ? Number(post.likes) : 0,
    replies: Number.isFinite(Number(post.replies)) ? Number(post.replies) : 0,
    timestamp: post.timestamp || post.createdAt || new Date().toISOString(),
    user: post.user || currentUser,
  };
}

function createPostId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `post-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatPostTime(value) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function renderPosts() {
  if (!postList) return;

  postList.innerHTML = posts
    .map(
      (post) => `
        <article class="post-card">
          <img src="${post.user.avatar}" class="avatar" alt="${post.user.name} profile">
          <div class="post-content">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
              <strong>${post.user.name}</strong>
              <span class="post-meta">${post.user.username} &middot; ${formatPostTime(post.timestamp)}</span>
            </div>
            <p class="mb-3">${post.content}</p>
            <div class="post-actions">
              <span><i class="bi bi-chat"></i> ${post.replies}</span>
              <span><i class="bi bi-heart"></i> ${post.likes}</span>
              <span><i class="bi bi-share"></i> Share</span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderCurrentUser() {
  document.querySelectorAll("[data-current-user-name]").forEach((element) => {
    element.textContent = currentUser.name;
  });

  document
    .querySelectorAll("[data-current-user-username]")
    .forEach((element) => {
      element.textContent = currentUser.username;
    });

  document.querySelectorAll("[data-current-user-bio]").forEach((element) => {
    element.textContent = currentUser.bio;
  });

  document
    .querySelectorAll("[data-current-user-following]")
    .forEach((element) => {
      element.textContent = currentUser.following;
    });

  document
    .querySelectorAll("[data-current-user-followers]")
    .forEach((element) => {
      element.textContent = currentUser.followers;
    });

  document.querySelectorAll("[data-current-user-posts]").forEach((element) => {
    element.textContent = currentUser.posts;
  });

  document.querySelectorAll("[data-current-user-photos]").forEach((element) => {
    element.textContent = currentUser.photos;
  });

  document
    .querySelectorAll("[data-current-user-location]")
    .forEach((element) => {
      element.textContent = currentUser.location;
    });

  document.querySelectorAll("[data-current-user-joined]").forEach((element) => {
    element.textContent = currentUser.joined;
  });

  document.querySelectorAll("[data-current-user-avatar]").forEach((element) => {
    element.setAttribute("src", currentUser.avatar);
    element.setAttribute("alt", `${currentUser.name} profile`);
  });

  document.querySelectorAll("[data-current-user-cover]").forEach((element) => {
    element.style.backgroundImage = `linear-gradient(135deg, rgba(255, 68, 0, 0.84), rgba(255, 168, 0, 0.78)), url("${currentUser.cover}")`;
  });
}

function renderSuggestedUsers() {
  if (!suggestedUsersContainer) return;

  suggestedUsersContainer.innerHTML = suggestedUsers
    .map(
      (user) => `
        <div class="suggested-user">
          <img src="${user.avatar}" alt="${user.name} profile">
          <div class="suggested-user-info">
            <strong>${user.name}</strong>
            <span class="text-secondary small">${user.username}</span>
          </div>
          <button class="btn btn-primary btn-sm">Follow</button>
        </div>
      `,
    )
    .join("");
}

postForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const content = postInput.value.trim();

  if (!content) {
    postAlert.classList.remove("d-none");
    postInput.focus();
    return;
  }

  postAlert.classList.add("d-none");

  const newPost = {
    content,
    id: createPostId(),
    likes: 0,
    replies: 0,
    timestamp: new Date().toISOString(),
    user: currentUser,
  };

  posts.unshift(newPost);
  savePosts();
  renderPosts();
  postInput.value = "";
});

menuToggle?.addEventListener("click", () => {
  document.body.classList.toggle("menu-open");
});

menuBackdrop?.addEventListener("click", () => {
  document.body.classList.remove("menu-open");
});

sidebarLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
  });
});

renderCurrentUser();
renderPosts();
renderSuggestedUsers();
