// Some reviews to start with
let reviews = [
  { name: "Arta", rating: 5, comment: "The vase is beautiful!" },
  { name: "Blerim", rating: 4, comment: "Good lamp, fast delivery." }
];

if (localStorage.getItem("reviews") != null) {
  reviews = JSON.parse(localStorage.getItem("reviews"));
}

// Show the reviews in the table
function showReviews() {
  let html = "";
  for (let i = 0; i < reviews.length; i++) {
    html += `
      <tr>
        <td>${reviews[i].name}</td>
        <td>${"⭐".repeat(reviews[i].rating)}</td>
        <td>${reviews[i].comment}</td>
      </tr>
    `;
  }
  document.getElementById("review-table").innerHTML = html;
}

// Check the review form and add the review
function addReview() {
  let name = document.getElementById("name").value;
  let rating = document.getElementById("rating").value;
  let comment = document.getElementById("comment").value;
  let error = document.getElementById("error");

  if (name == "") {
    error.innerHTML = "Please write your name.";
    return false;
  }

  if (rating == "") {
    error.innerHTML = "Please choose a rating.";
    return false;
  }

  if (comment == "") {
    error.innerHTML = "Please write a comment.";
    return false;
  }

  reviews.push({ name: name, rating: Number(rating), comment: comment });
  localStorage.setItem("reviews", JSON.stringify(reviews));
  showReviews();

  error.innerHTML = "";
  document.getElementById("review-form").reset();
  return false; // stay on the page
}

showReviews();
