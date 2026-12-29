import { Component } from '@angular/core';
import { Community } from './components/community/community';
import { Episodes } from './components/episodes/episodes';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { Hosts } from './components/hosts/hosts';
import { MiniPlayer } from './components/mini-player/mini-player';
import { Navbar } from './components/navbar/navbar';
import { Topics } from './components/topics/topics';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Episodes, Topics, Hosts, Community, Footer, MiniPlayer],
  templateUrl: './app.html',
})
export class App {}
