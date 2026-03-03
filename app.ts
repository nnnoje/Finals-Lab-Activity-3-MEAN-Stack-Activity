import { HttpClient } from '@angular/common/http';
import { Component, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None
})
export class AppComponent {
  title = 'booksapp';
  readonly APIUrl = "http://localhost:5038/api/books/";

  constructor(private http: HttpClient) {}

  books: any = [];
  editingBook: any = null;

  refreshBooks() {
    this.http.get(this.APIUrl + 'GetBooks').subscribe(data => {
      this.books = data;
    });
  }

  ngOnInit() {
    this.refreshBooks();
  }

  addBook() {
    var formData = new FormData();
    formData.append("title",       (<HTMLInputElement>document.getElementById("newBook")).value);
    formData.append("author",      (<HTMLInputElement>document.getElementById("newAuthor")).value);
    formData.append("year",        (<HTMLInputElement>document.getElementById("newYear")).value);
    formData.append("description", (<HTMLInputElement>document.getElementById("newDesc")).value);
    formData.append("price",       (<HTMLInputElement>document.getElementById("newPrice")).value);

    this.http.post(this.APIUrl + 'AddBook', formData).subscribe(data => {
      alert(data);
      this.refreshBooks();
    });
  }

  deleteBook(id: any) {
    this.http.delete(this.APIUrl + 'DeleteBook?id=' + id).subscribe(data => {
      alert(data);
      this.refreshBooks();
    });
  }

  openEdit(book: any) {
    this.editingBook = { ...book };
  }

  closeEdit() {
    this.editingBook = null;
  }

  saveEdit() {
    var formData = new FormData();
    formData.append("title",       this.editingBook.title);
    formData.append("author",      this.editingBook.author);
    formData.append("year",        this.editingBook.year);
    formData.append("description", this.editingBook.description);
    formData.append("price",       this.editingBook.price);

    this.http.put(this.APIUrl + 'UpdateBook?id=' + this.editingBook.id, formData).subscribe(data => {
      alert(data);
      this.closeEdit();
      this.refreshBooks();
    });
  }
}