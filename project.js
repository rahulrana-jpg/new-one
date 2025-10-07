function validateForm(event) {
            event.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorMessage = document.getElementById('error-message');
            // Simple email regex for demonstration
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                errorMessage.textContent = "Please enter a valid email address.";
                errorMessage.style.display = "block";
                return false;
            }
            if (password.length < 6) {
                errorMessage.textContent = "Password must be at least 6 characters.";
                errorMessage.style.display = "block";
                return false;
            }
            errorMessage.style.display = "none";
            // Here you would normally submit the form or send a request
            alert("Login successful (demo)!");
            return true;
        }

        // Password show/hide functionality
        document.addEventListener('DOMContentLoaded', function() {
            const passwordInput = document.getElementById('password');
            const togglePassword = document.getElementById('togglePassword');
            togglePassword.addEventListener('click', function() {
                const type = passwordInput.type === 'password' ? 'text' : 'password';
                passwordInput.type = type;
                togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
            });
        });

        document.addEventListener('DOMContentLoaded', function() {
            const postForm = document.getElementById('post-form');
            const postsList = document.getElementById('posts-list');
            const newPostSection = document.getElementById('new-post-section');
            const postsSection = document.getElementById('posts-section');
            const viewPostSection = document.getElementById('view-post-section');
            const viewTitle = document.getElementById('view-title');
            const viewContent = document.getElementById('view-content');
            const backBtn = document.getElementById('back-btn');

            // Load posts from localStorage
            function getPosts() {
                return JSON.parse(localStorage.getItem('blogPosts') || '[]');
            }

            function savePosts(posts) {
                localStorage.setItem('blogPosts', JSON.stringify(posts));
            }

            function renderPosts() {
                postsList.innerHTML = '';
                const posts = getPosts();
                if (posts.length === 0) {
                    postsList.innerHTML = '<li>No posts yet.</li>';
                    return;
                }
                posts.forEach((post, idx) => {
                    const li = document.createElement('li');
                    li.textContent = post.title;
                    li.addEventListener('click', () => showPost(idx));
                    postsList.appendChild(li);
                });
            }

            function showPost(idx) {
                const posts = getPosts();
                const post = posts[idx];
                viewTitle.textContent = post.title;
                viewContent.textContent = post.content;
                newPostSection.classList.add('hidden');
                postsSection.classList.add('hidden');
                viewPostSection.classList.remove('hidden');
            }

            backBtn.addEventListener('click', () => {
                viewPostSection.classList.add('hidden');
                newPostSection.classList.remove('hidden');
                postsSection.classList.remove('hidden');
            });

            postForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const title = document.getElementById('title').value.trim();
                const content = document.getElementById('content').value.trim();
                if (!title || !content) return;
                const posts = getPosts();
                posts.unshift({ title, content });
                savePosts(posts);
                postForm.reset();
                renderPosts();
            });

            renderPosts();
        });