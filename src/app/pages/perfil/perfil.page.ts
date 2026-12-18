import { Component, OnInit } from '@angular/core';
import { InfoServiceUsuarioDetail } from 'src/app/services/info.serviceUsuarioDetail';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage';

interface userDetail {
  email: string;
  nomeCompleto: string;
  altura: number;
  peso: number;
}

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
})

export class PerfilPage implements OnInit {
  userLogged: userDetail;
  constructor(
    private router: Router,
    private infoServiceUsuarioDetail: InfoServiceUsuarioDetail,
    private storage: Storage,
  ) { }

  carregarDetalhesUsuario(email: string) {
    this.infoServiceUsuarioDetail.getUsuarioDetails()
    .subscribe((usersDetail) =>{
      return usersDetail.forEach((changes) =>{
        const changesMatch:any = changes.payload.doc.data();
        if(changesMatch.email == email){

          this.userLogged = {
            email: changesMatch.email,
            peso: changesMatch.peso,
            altura: changesMatch.altura,
            nomeCompleto: changesMatch.nomeCompleto,
            
          }
        }
      })
    });
  }
  async ngOnInit() {
    this.storage.create();
    await this.storage.get('email').then((val)=>{
      this.carregarDetalhesUsuario(val);
    });
  }
  

}
