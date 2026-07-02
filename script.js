document.addEventListener('DOMContentLoaded', loadData); // [cite: 325]
const mModal = new bootstrap.Modal(document.getElementById('mahasiswaModal')); // [cite: 326]

function loadData() { // [cite: 331]
    fetch('api.php?action=list') // [cite: 332]
        .then(response => response.json()) // [cite: 333]
        .then(data => {
            let html = ''; // [cite: 335]
            if (data.length === 0) { // [cite: 336]
                html = '<tr><td colspan="6" class="text-center text-muted p-4">Belum ada data mahasiswa.</td></tr>'; // [cite: 337, 338]
            } else { // [cite: 339]
                data.forEach((mhs, index) => { // [cite: 340]
                    html += `
                    <tr>
                        <td class="ps-3 align-middle">${index + 1}</td>
                        <td class="align-middle">${mhs.nim}</td>
                        <td class="align-middle">${mhs.nama}</td>
                        <td class="align-middle">${mhs.jurusan}</td>
                        <td class="align-middle">${mhs.email}</td>
                        <td class="text-center align-middle">
                            <button class="btn btn-warning btn-sm me-1" onclick="siapkanEdit(${mhs.id})">Edit</button>
                            <button class="btn btn-danger btn-sm" onclick="hapusData(${mhs.id})">Hapus</button>
                        </td>
                    </tr>`; // [cite: 341, 342, 343, 344, 345, 346, 347, 348, 349, 350, 351, 352, 353]
                });
            }
            document.getElementById('tempat-data-mahasiswa').innerHTML = html; // [cite: 356]
        })
        .catch(err => console.error("Gagal memuat data: ", err)); // [cite: 358]
}

function siapkanTambah() { // [cite: 365]
    document.getElementById('modalTitle').innerText = 'Tambah Data Mahasiswa'; // [cite: 367]
    document.getElementById('formMahasiswa').reset(); // [cite: 368]
    document.getElementById('mahasiswa_id').value = ''; // [cite: 369]
}

function siapkanEdit(id) { // [cite: 375]
    document.getElementById('modalTitle').innerText = 'Ubah Data Mahasiswa'; // [cite: 377]
    document.getElementById('formMahasiswa').reset(); // [cite: 377]

    // Diperbaiki: Template literal harus memakai backtick (`)
    fetch(`api.php?action=get_single&id=${id}`) // [cite: 379]
        .then(response => response.json()) // [cite: 380]
        .then(data => {
            document.getElementById('mahasiswa_id').value = data.id; // [cite: 382]
            document.getElementById('nim').value = data.nim; // [cite: 383]
            document.getElementById('nama').value = data.nama; // [cite: 384]
            document.getElementById('jurusan').value = data.jurusan; // [cite: 384]
            document.getElementById('email').value = data.email; // [cite: 385]
            
            mModal.show(); // [cite: 388]
        })
        .catch(err => console.error("Gagal mengambil data detail: ", err)); // [cite: 387]
}

function simpanData(event) { // [cite: 395]
    event.preventDefault(); // [cite: 397]
    const form = document.getElementById('formMahasiswa'); // [cite: 398]
    const formData = new FormData(form); // [cite: 399]

    fetch('api.php?action=save', { // [cite: 400]
        method: 'POST', // [cite: 402]
        body: formData // [cite: 403]
    })
    .then(response => response.json()) // [cite: 404]
    .then(res => { // [cite: 405]
        if (res.status === 'success') { // [cite: 406]
            alert('Data berhasil disimpan!'); // [cite: 407]
            mModal.hide(); // [cite: 408]
            loadData(); // [cite: 409]
        } else { // [cite: 411]
            alert('Error: ' + res.message); // [cite: 412]
        }
    })
    .catch(err => console.error("Gagal mengirim data: ", err)); // [cite: 415]
}

function hapusData(id) { // [cite: 422]
    if (confirm('Apakah Anda yakin ingin menghapus data mahasiswa ini secara permanen?')) { // [cite: 423]
        const formData = new FormData(); // [cite: 424]
        formData.append('id', id); // [cite: 425]

        fetch('api.php?action=delete', { // [cite: 426]
            method: 'POST', // [cite: 428]
            body: formData // [cite: 429]
        })
        .then(response => response.json()) // [cite: 430]
        .then(res => { // [cite: 430]
            if (res.status === 'success') { // [cite: 431]
                alert('Data berhasil dihapus!'); // [cite: 432]
                loadData(); // [cite: 432]
            } else { // [cite: 433]
                alert('Error: ' + res.message); // [cite: 434]
            }
        })
        .catch(err => console.error("Gagal menghapus data: ", err)); // [cite: 437]
    }
}