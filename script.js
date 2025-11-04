document.getElementById('bioForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Collecting values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const dob = document.getElementById('dob').value;
  const gender = document.getElementById('gender').value;
  const bio = document.getElementById('bio').value;

  // Display in output box
  const outputDiv = document.getElementById('output');
  outputDiv.style.display = 'block';
  outputDiv.innerHTML = `
    <h3>✨ Your Submitted Bio ✨</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Date of Birth:</strong> ${dob}</p>
    <p><strong>Gender:</strong> ${gender}</p>
    <p><strong>Bio:</strong> ${bio}</p>
  `;

  // Reset form after display
  document.getElementById('bioForm').reset();
});