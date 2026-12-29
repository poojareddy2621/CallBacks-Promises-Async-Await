function fetchUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("User data fetched");
            resolve({ userId: 1, name: "Pooja" });
        }, 1000);
    });
}
function fetchPosts(user) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Posts fetched for:", user.name);
            resolve({ postId: 101, userId: user.userId });
        }, 1000);
    });
}
function fetchComments(post) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Comments fetched for post:", post.postId);
            resolve("This is a comment");
        }, 1000);
    });
}
fetchUser()
.then(user => {
    return fetchPosts(user);
})
.then(post => {
    return fetchComments(post);
})
.then(comments => {
    console.log("Comments:", comments);
})
.catch(error => {
    console.log("Error:", error);
});