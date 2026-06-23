//Convert Promise-based code into Async/Await implementations.


//.then() → await
async function getUser() {
  const response = await fetch("/api/user");
  const user = await response.json();

  console.log(user);
  return user;
}


//.catch()
async function getUser() {
  try {
    const response = await fetch("/api/user");
    return await response.json();
  } catch (error) {
    console.error(error);
  }
}


//Promise.all()
async function loadData() {
  const [user, posts, comments] = await Promise.all([
    fetchUser(),
    fetchPosts(),
    fetchComments()
  ]);
  console.log(user, posts, comments)
}


//Promise.race()
async function loadData() {
  try {
    const result = await Promise.race([
      fetch("/api/data"),
      timeoutPromise(5000)
    ])
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}

