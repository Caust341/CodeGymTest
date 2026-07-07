class CongNhanManager {
    constructor() {
        this.danhSach = [
            new CongNhan("1", "Nguyễn Hoàng Lan", "23-03-2000", "Hà Nội", 2000, "Abc"),
        ];
    }

    getSortedList() {
        return [...this.danhSach].sort((a, b) => a.hoTen.localeCompare(b.hoTen));
    }

    addWorker(worker) {
        this.danhSach.push(worker);
    }

    deleteWorker(id) {
        this.danhSach = this.danhSach.filter(worker => worker.id !== id);
    }

    updateWorker(id, updatedData) {
        const index = this.danhSach.findIndex(worker => worker.id === id);
        if (index !== -1) { F
            this.danhSach[index] = { ...this.danhSach[index], ...updatedData };
        }
    }
}