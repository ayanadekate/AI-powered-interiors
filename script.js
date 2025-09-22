document.getElementById("designForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const imageInput = document.getElementById("roomImage");
  const style = document.getElementById("styleSelect").value;
  const outputDiv = document.getElementById("output");

  if (!imageInput.files.length || !style) {
    alert("Please upload an image and select a style.");
    return;
  }

  const image = imageInput.files[0];
  const reader = new FileReader();

  reader.onload = function (event) {
    outputDiv.innerHTML = `
      <p>🧠 AI is processing your <strong>${style}</strong> design...</p>
      <p><em>(In a real project, this would show the AI-generated design)</em></p>
      <p>Here’s your uploaded room image:</p>
      <img src="${event.target.result}" alt="Uploaded Room" class="preview"/>
    `;
  };

  reader.readAsDataURL(image);
});