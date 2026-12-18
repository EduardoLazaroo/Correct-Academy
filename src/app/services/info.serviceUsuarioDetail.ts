import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Info } from '../interfaces/info';
import { Router } from '@angular/router';

export class userDetail {
  email: string;
  nomeCompleto: string;
  altura: number;
  peso: number;
}

@Injectable({
  providedIn: 'root'
})
export class InfoServiceUsuarioDetail {
  private infoCollection: AngularFirestoreCollection<Info>;

  constructor(
    private afs: AngularFirestore,
    private router: Router) {
    this.infoCollection = this.afs.collection<Info>('Info');
  }

  create(detalhe: userDetail) {
    return this.afs.collection('usuarioDetail').add(detalhe);
  }

  getUsuarioDetails() {
    return this.afs.collection('usuarioDetail').snapshotChanges();
  }
  
  getUsuarioDetail(id:string) {
    return this.afs.collection('usuarioDetail').doc(id).valueChanges();
  }

  update(id, userDetail: userDetail) {
    this.afs.collection('usuarioDetail').doc(id).update(userDetail)
      .then(() => {
        this.router.navigate(['/todo-list']);
      }).catch(error => console.error(error));
  }

  delete(id: string) {
    this.afs.doc('usuarioDetail/' + id).delete();
  }

}