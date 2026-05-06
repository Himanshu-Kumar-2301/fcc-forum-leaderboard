const forumLatest =
  "https://cdn.freecodecamp.org/curriculum/forum-latest/latest.json";
const forumTopicUrl = "https://forum.freecodecamp.org/t/";
const forumCategoryUrl = "https://forum.freecodecamp.org/c/";
const avatarUrl = "https://cdn.freecodecamp.org/curriculum/forum-latest";

const allCategories = {
  299: { category: "Career Advice", className: "career" },
  409: { category: "Project Feedback", className: "feedback" },
  417: { category: "freeCodeCamp Support", className: "support" },
  421: { category: "JavaScript", className: "javascript" },
  423: { category: "HTML - CSS", className: "html-css" },
  424: { category: "Python", className: "python" },
  432: { category: "You Can Do This!", className: "motivation" },
  560: { category: "Back-End Development", className: "backend" },
};

const postsContainer = document.getElementById("posts-container");

const timeAgo = (time) => {
  const now = new Date();
  const timeDiff = Math.floor((now - new Date(time)) / 60000);
  if (timeDiff < 60) {
    return timeDiff + "m ago";
  } else if (Math.floor(timeDiff / 60) < 24) {
    return Math.floor(timeDiff / 60) + "h ago";
  } else {
    return Math.floor(timeDiff / 1440) + "d ago";
  }
};

const viewCount = (views) => {
  return views >= 1000 ? Math.floor(views / 1000) + "k" : views;
};

const forumCategory = (id) => {
  const { category, className } = allCategories[id]
    ? allCategories[id]
    : {
        category: "General",
        className: "general",
      };
  return `<a class="category ${className}" href="${forumCategoryUrl}${className}/${id}">${category}</a>`;
};

const avatars = (posters, users) => {
  let res = "";
  posters.forEach(({ user_id }) => {
    const { avatar_template, name } = users.find((user) => user.id === user_id);
    res += `<img src="${avatarUrl}${avatar_template.replace(/{size}/i, "30")}" alt="${name}"/>`;
  });
  return res;
};

const showLatestPosts = (posts) => {
  postsContainer.innerHTML = "";
  const { users, topic_list } = posts;
  topic_list.topics.forEach(
    ({
      id,
      title,
      views,
      posts_count,
      slug,
      posters,
      category_id,
      bumped_at,
    }) => {
      postsContainer.innerHTML += `
    <tr>
      <td>
        <a class="post-title" href="${forumTopicUrl}${slug}/${id}">${title}</a>
        ${forumCategory(category_id)}
      </td>
      <td>
        <div class="avatar-container">
        ${avatars(posters, users)}
        </div>
      </td>
      <td>${posts_count - 1}</td>
      <td>${viewCount(views)}</td>
      <td>${timeAgo(bumped_at)}</td>
    </tr>
    `;
    },
  );
};

const fetchData = async () => {
  try {
    const res = await fetch(forumLatest);
    const data = await res.json();
    showLatestPosts(data);
  } catch (err) {
    console.error(err);
  }
};

fetchData();
