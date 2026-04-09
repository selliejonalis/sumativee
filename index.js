document.getElementById('tampil').onclick = function() {
	var name = document.getElementById('name').value;
    var kelas = document.getElementById('kelas').value;

    var ekskul = "";
    var cek = document.getElementsByName('ekskul');
    for (var i = 0; i < cek.length; i++) {
        if (cek[i].checked) {
            ekskul += cek[i].value + " ";
        }
    }

    var jadwal = "";
    var radio = document.getElementsByName('jadwal');
    for (var i = 0; i < radio.length; i++) {
        if (radio[i].checked) {
            jadwal = radio[i].value;
        }
    }

    document.getElementById('hasil').innerText =
        "Nama: " + name +
        "\nKelas: " + kelas +
        "\nEkskul: " + ekskul +
        "\nJadwal: " + jadwal;
}