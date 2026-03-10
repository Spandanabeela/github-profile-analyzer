function getProfile(){

const username = document.getElementById("username").value;

document.getElementById("profile").innerHTML = "Loading...";
document.getElementById("repos").innerHTML = "";

// Fetch user profile
fetch(`https://api.github.com/users/${username}`)
.then(res => res.json())
.then(data => {

if(data.message === "Not Found"){
document.getElementById("profile").innerHTML = "<h2>User not found</h2>";
return;
}

document.getElementById("profile").innerHTML = `
<img src="${data.avatar_url}">
<h2>${data.name}</h2>
<p>${data.bio ? data.bio : "No bio available"}</p>
<p>Followers: ${data.followers}</p>
<p>Public Repos: ${data.public_repos}</p>
`;

});

// Fetch repositories
fetch(`https://api.github.com/users/${username}/repos`)
.then(res => res.json())
.then(repos => {

let repoList = "";

// show top 5 repos
repos.slice(0,5).forEach(repo => {

repos.sort((a,b) => b.stargazers_count - a.stargazers_count);
repoList += `
<div class="repo">
<h3>${repo.name}</h3>
<p>⭐ Stars: ${repo.stargazers_count}</p>
<p>🍴 Forks: ${repo.forks_count}</p>
<p>Language: ${repo.language}</p>
<a href="${repo.html_url}" target="_blank">View Repo</a>
</div>
`;

});

document.getElementById("repos").innerHTML = repoList;


// ---- LANGUAGE CHART ----

let languages = {};

repos.forEach(repo => {

if(repo.language){

if(languages[repo.language]){
languages[repo.language]++;
}else{
languages[repo.language] = 1;
}

}

});

const labels = Object.keys(languages);
const values = Object.values(languages);

const ctx = document.getElementById("languageChart");

new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:values
}]
}
});

});

}
document.getElementById("username").addEventListener("keypress", function(event){

if(event.key === "Enter"){
getProfile();
}

});