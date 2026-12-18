import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Info } from '../interfaces/info';
import { Router } from '@angular/router';

export class PreferenciasTreino {
  perna: string;
  costas: string;
  peito: string;
  aerobico: string;
}

@Injectable({
  providedIn: 'root'
})
export class InfoService {
  private infoCollection: AngularFirestoreCollection<Info>;

  constructor(
    private afs: AngularFirestore,
    private router: Router) {
    this.infoCollection = this.afs.collection<Info>('Info');
  }

  create(preferencias: PreferenciasTreino) {
    return this.afs.collection('tasks').add(preferencias);
  }

  getTasks() {
    return this.afs.collection('tasks').snapshotChanges();
  }
  
  getTask(id) {
    return this.afs.collection('tasks').doc(id).valueChanges();
  }

  update(id: string, preferencias: PreferenciasTreino) {
    this.afs.collection('tasks').doc(id).update(preferencias)
      .then(() => {
        this.router.navigate(['/todo-list']);
      }).catch(error => console.error(error));
  }

  delete(id: string) {
    this.afs.doc('tasks/' + id).delete();
  }

}