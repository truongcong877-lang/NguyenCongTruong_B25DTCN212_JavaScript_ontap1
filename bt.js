const titleInput = document.querySelector("#title");
const artistInput = document.querySelector("#artist");
const submitBtn = document.querySelector("#submitBtn");
const songTable = document.querySelector("#songTable");
const searchInput = document.querySelector("#search");
const formTitle = document.querySelector("#formTitle");

let songs = [];
let editId = null;
let nextId = 1;
// Render danh sách
const renderSong = (list = songs) => {
    let songHtml = "";
    list.forEach((element) => {
        songHtml += `<tr>
        <td>${element.id}</td>
        <td>${element.title}</td>
        <td>${element.artist}</td>
        <td>
          <button onclick="editSong(${element.id})">Sửa</button>
          <button onclick="deleteSong(${element.id})">Xóa</button>
        </td>
      </tr>`
    });
    songTable.innerHTML = songHtml;
};

// Reset form
const resetForm = () => {
  titleInput.value = "";
  artistInput.value = "";
  formTitle.innerText = "Thêm bài hát";
  submitBtn.innerText = "Thêm";
  editId = null;
};

// Thêm và sửa
const handleSubmit = () => {
  const title = titleInput.value.trim();
  const artist = artistInput.value.trim();

  if (!title || !artist) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Hãy nhập đầy đủ thông tin!",
    });
    return;
  }

  if (editId === null) {
    const newSong = {
      id: nextId++,
      title,
      artist,
    };
    songs.push(newSong);

    Swal.fire("Đã thêm!", "Bài hát đã được thêm.", "success");

  } else {
    const song = songs.find((s) => s.id === editId);
    if (song) {
      song.title = title;
      song.artist = artist;
    }

    Swal.fire({
      title: "Cập nhật thành công!",
      icon: "success",
      draggable: true
    });
  }

  resetForm();
  renderSong();
};

// Xoá
const deleteSong = (id) => {
  Swal.fire({
    title: "Bạn có muốn xoá bài hát?",
    text: "Hành động này không thể hoàn tác!",
    icon: "warning",
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: "Xoá",
    denyButtonText: "Không xoá",
    cancelButtonText: "Huỷ"
  }).then((result) => {

    if (result.isConfirmed) {
      songs = songs.filter(song => song.id !== id);
      renderSong();

      Swal.fire("Đã xoá!", "Bài hát đã bị xoá.", "success");

    } else if (result.isDenied) {
      Swal.fire("Đã huỷ", "Bài hát vẫn được giữ.", "info");
    }
  });
};

// Sửa
const editSong = (id) => {
  const song = songs.find(s => s.id === id);

  if (song) {
    titleInput.value = song.title;
    artistInput.value = song.artist;
  }

  editId = id;
  formTitle.innerText = "Sửa bài hát";
  submitBtn.innerText = "Cập nhật";
};

// Tìm kiếm
const searchSong = () => {
  const keyword = searchInput.value.toLowerCase();

  const filtered = songs.filter((song) =>
    song.title.toLowerCase().includes(keyword)
  );

  renderSong(filtered)
};
