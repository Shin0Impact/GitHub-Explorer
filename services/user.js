// TASK 1: FETCH USER PROFILE

// Optional: set GITHUB_TOKEN as an environment variable to raise your rate
// limit (60/hr unauthenticated -> 5000/hr authenticated). Never hardcode a
// token in source code -- especially not in a file you're about to commit.
function buildHeaders() {
  const headers = {};
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function fetchGitHubUser(username) {
  return fetch(`https://api.github.com/users/${username}`, {
    headers: buildHeaders(),
  }).then((response) => {
    if (response.status === 403) {
      throw new Error("Rate limit reached -- try again in 1 hour");
    }
    if (!response.ok) {
      throw new Error("User not found");
    }
    return response.json();
  });
}

module.exports = { fetchGitHubUser };

// INTERNAL TEST: Runs ONLY when executing this file directly
if (require.main === module) {
  console.log("--- Running Internal Test for Task 1 ---");

  fetchGitHubUser("octocat")
    .then((user) => {
      console.log("Task 1 Test Result:", {
        login: user.login,
        name: user.name,
        public_repos: user.public_repos,
      });
    })
    .catch((error) => {
      console.log("Task 1 Test Error:", error.message);
    });
}
