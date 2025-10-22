// feed.js

// Almacenamiento inicial para simular la base de datos
let posts = [];
const savedPostsKey = 'instagramSavedPosts';

// 1. Funciones de Ayuda
const getFormattedDate = () => {
    const date = new Date();
    return `${date.getDate()}/${date.getMonth() + 1}`;
};

// 2. Renderizar Posts
const renderPosts = (postList) => {
    const container = document.getElementById('postsContainer');
    container.innerHTML = ''; // Limpia el contenedor

    postList.forEach(post => {
        const postHTML = `
            <div class="post shadow-sm mb-5">
                <div class="post-header d-flex justify-content-between align-items-center p-3 border-bottom">
                    <h2 class="h5 mb-0">${post.username}</h2>
                    <span class="text-muted small">${post.date}</span>
                </div>
                <div class="post-img">
                    <img src="${post.imageUrl}" alt="Foto del post" class="img-fluid">
                </div>
                <div class="post-body p-3">
                    <div class="post-actions mb-2">
                        <i class="far fa-heart fa-lg mr-3"></i>
                        <i class="far fa-comment fa-lg mr-3"></i>
                        <i class="far fa-paper-plane fa-lg"></i>
                    </div>
                    <p class="font-weight-bold mb-1">${post.likes} Me Gusta</p>
                    <p class="post-caption mb-1">${post.caption}</p>
                    <p class="text-muted small">Ver los comentarios...</p>
                </div>
            </div>
        `;
        container.innerHTML += postHTML;
    });
};

// 3. Crear Nuevo Post
document.getElementById('publishPostBtn').addEventListener('click', () => {
    const imageInput = document.getElementById('postImageFile');
    const caption = document.getElementById('postCaption').value;

    if (imageInput.files.length === 0) {
        alert('Por favor, selecciona una imagen para publicar.');
        return;
    }

    const file = imageInput.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        const newPost = {
            id: Date.now(),
            username: "Juan_Carlos_Dev", // Nombre de usuario fijo
            imageUrl: e.target.result, // URL temporal de la imagen
            caption: caption,
            date: getFormattedDate(),
            likes: Math.floor(Math.random() * 100) + 10, // Likes aleatorios
        };

        // 1. Guardar los posts antiguos en localStorage (Simulando "Guardados")
        const savedPosts = JSON.parse(localStorage.getItem(savedPostsKey)) || [];
        
        // Mover los posts actuales a "Guardados" (excepto el que acabamos de publicar)
        if (posts.length > 0) {
            savedPosts.push(...posts);
            localStorage.setItem(savedPostsKey, JSON.stringify(savedPosts));
        }

        // 2. Reemplazar el array de posts con solo el nuevo post (para que solo se vea este)
        posts = [newPost];
        renderPosts(posts);

        // 3. Ocultar el modal y limpiar el formulario
        $('#newPostModal').modal('hide');
        document.getElementById('newPostForm').reset();
    };

    reader.readAsDataURL(file);
});

// 4. Mostrar Posts Guardados
document.getElementById('viewSavedPosts').addEventListener('click', (e) => {
    e.preventDefault();
    const savedPosts = JSON.parse(localStorage.getItem(savedPostsKey)) || [];
    
    if (savedPosts.length === 0) {
        document.getElementById('postsContainer').innerHTML = `
            <div class="alert alert-info text-center" role="alert">
                Aún no tienes posts guardados.
            </div>
        `;
    } else {
        renderPosts(savedPosts.reverse()); // Muestra los guardados, ordenados por el más reciente
    }
});


// 5. Inicialización (Cargar un post de ejemplo al inicio)
document.addEventListener('DOMContentLoaded', () => {
    posts = [{
        id: 1,
        username: "Dev_Community", 
        imageUrl: "https://picsum.photos/600/400?random=1",
        caption: "¡Bienvenidos al feed! Usa el botón 'Create new post' para empezar a publicar.",
        date: "01/01",
        likes: 120,
    }];
    renderPosts(posts);
});