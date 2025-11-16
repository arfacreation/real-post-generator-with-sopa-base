let api = "https://vtdjxmoanbtqafbzkult.supabase.co"
let key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0ZGp4bW9hbmJ0cWFmYnprdWx0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwMzc4MTUsImV4cCI6MjA3ODYxMzgxNX0.mmOzgzPre4SxZU286J-Gn45dvBYX9sMBCPcz-EXRqhw"
let client= supabase.createClient(api,key)

   function add() {
    let things = document.getElementsByClassName("addt")[0];
    things.innerHTML = `
        <input type="text" id="text" placeholder="Enter title">
        <br><br>
        <textarea id="desc" placeholder="Enter description"></textarea>
        <br><br>
<label for="">Background Color:  <input type="color" name="" id="bg"></label>
<br><br>
<label for=""> Heading Color:  <input type="color" name="" id="hc"></label>
<br><br>
<label for=""> Descirption  Color:  <input type="color" name="" id="bod"></label>
<br><br>
<label for=""> image:  <input type="file" name="" id="img"></label>
<br><br>
        <button onclick="post()">Add a Post</button>
    `;
}

async function post() {
     let text  = document.getElementById("text").value;
    let desc  = document.getElementById("desc").value;
    let add = document.getElementById("addd");
   let bg = document.getElementById("bg").value
  let  head = document.getElementById("hc").value
  let body = document.getElementById("bod").value
  img = document.getElementById("img").files[0]
    let imgURL = "";
    if (img) {
        imgURL = URL.createObjectURL(img);
    }
const { data, error } = await client
  .from('post_generator')
  .insert({
    heading: text,
    description: desc,
    image: imgURL,
    bgcolor:bg,
    bodycolor:body,
    headcolor:head
  });
  add.innerHTML += `
    <div id="add" style="background:${bg}">
      <h3 style="color:${head}">${text}</h3>
      <img src="${imgURL}"  style="max-width:100%; border-radius:8px;">
      <p style="color:${body}">${desc}</p>
    </div>
  `
  }

window.onload = async function refresh() {
  const { data, error } = await client
    .from('post_generator')
    .select();

  let add = document.getElementById("addd");
  data.forEach(post => {
    add.innerHTML += `
      <div style="background:${post.bgcolor}; margin-bottom:20px; padding:10px; border-radius:8px;">
        <h3 style="color:${post.headcolor}">${post.heading}</h3>
        <img src="${post.image}" style="max-width:100%; border-radius:8px;">
        <p style="color:${post.bodycolor}">${post.description}</p>
      </div>
    `;
  });
}