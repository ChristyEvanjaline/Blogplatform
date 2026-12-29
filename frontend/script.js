const API_URL = "http://localhost:5001/api";

// REGISTER
async function register() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Registration successful!");
            window.location.href = "login.html";
        } else {
            alert(data.message || "Registration failed");
        }
    } catch (error) {
        alert("Server connection failed!");
        console.error(error);
    }
}

// LOGIN
async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login successful!");
            window.location.href = "dashboard.html";
        } else {
            alert(data.message || "Invalid email or password");
        }
    } catch (error) {
        alert("Server connection failed!");
        console.error(error);
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// CREATE POST
async function createPost() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    const token = localStorage.getItem("token");

    if (!title || !content) {
        alert("Please enter title and content");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/posts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ title, content })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Post created successfully!");
            window.location.href = "dashboard.html";
        } else {
            alert(data.message || "Unable to create post");
        }
    } catch (error) {
        alert("Server connection failed!");
        console.error(error);
    }
}

// LOAD POSTS
async function loadPosts() {
    const postsContainer = document.getElementById("posts");

    if (!postsContainer) return;

    try {
        const response = await fetch(`${API_URL}/posts`);
        const posts = await response.json();

        if (!response.ok) {
            throw new Error("Unable to fetch posts");
        }

        postsContainer.innerHTML = "";

        posts.forEach(post => {
            const postCard = document.createElement("div");
            postCard.className = "post-card";

            const title = document.createElement("h3");
            title.textContent = post.title;

            const content = document.createElement("p");
            content.textContent = post.content;

            const author = document.createElement("p");
            author.textContent = "Author: " + (post.author?.name || "Unknown");

            const commentInput = document.createElement("input");
            commentInput.placeholder = "Write a comment";
            commentInput.id = `comment-${post._id}`;

            const commentButton = document.createElement("button");
            commentButton.textContent = "Add Comment";
            commentButton.onclick = () => addComment(post._id);

            const viewButton = document.createElement("button");
            viewButton.textContent = "View Comments";
            viewButton.onclick = () => loadComments(post._id);

            const comments = document.createElement("div");
            comments.id = `comments-${post._id}`;

            postCard.append(
                title,
                content,
                author,
                commentInput,
                commentButton,
                viewButton,
                comments
            );

            postsContainer.appendChild(postCard);
        });

    } catch (error) {
        console.error(error);
        postsContainer.textContent = "Unable to load posts.";
    }
}

// EDIT POST
async function editPost(id, oldTitle, oldContent) {
    const title = prompt("Enter new title:", oldTitle);
    const content = prompt("Enter new content:", oldContent);

    if (title === null || content === null) return;

    try {
        const response = await fetch(`${API_URL}/posts/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify({ title, content })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Post updated successfully!");
            loadPosts();
        } else {
            alert(data.message || "Update failed");
        }
    } catch (error) {
        console.error(error);
        alert("Server connection failed!");
    }
}

// DELETE POST
async function deletePost(id) {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
        const response = await fetch(`${API_URL}/posts/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            alert("Post deleted successfully!");
            loadPosts();
        } else {
            alert(data.message || "Delete failed");
        }
    } catch (error) {
        console.error(error);
        alert("Server connection failed!");
    }
}

// ADD COMMENT
async function addComment(postId) {
    const input = document.getElementById(`comment-${postId}`);
    const content = input.value.trim();

    if (!content) {
        alert("Please enter a comment");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/comments/${postId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify({ content })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Comment added successfully!");
            input.value = "";
            loadComments(postId);
        } else {
            alert(data.message || "Comment failed");
        }
    } catch (error) {
        console.error(error);
        alert("Server connection failed!");
    }
}

// LOAD COMMENTS
async function loadComments(postId) {
    const commentsContainer = document.getElementById(`comments-${postId}`);

    try {
        const response = await fetch(`${API_URL}/comments/${postId}`);
        const comments = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load comments");
        }

        commentsContainer.innerHTML = "";

        comments.forEach(comment => {
            const item = document.createElement("p");
            item.textContent =
                `${comment.author?.name || "User"}: ${comment.content}`;

            commentsContainer.appendChild(item);
        });

    } catch (error) {
        console.error(error);
        commentsContainer.textContent = "Unable to load comments.";
    }
}

// LOAD POSTS WHEN PAGE OPENS
document.addEventListener("DOMContentLoaded", function () {
    loadPosts();
});