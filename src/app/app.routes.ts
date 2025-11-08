import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Mainpage } from './components/mainpage/mainpage/mainpage';
import { Skills } from './components/skills/skills/skills';
import {FavoriteColor} from './components/colors/favorite-color/favorite-color';
import { FavoriteSport } from './components/sports/favorite-sport/favorite-sport';
import { FavoriteFood } from './components/foods/favorite-food/favorite-food';
import { Notfound } from './components/notfound/notfound/notfound';
export const routes: Routes = [
{path: 'mainpage',component:Mainpage},
{path: 'skills',component:Skills},
{path: 'colors',component:FavoriteColor},
{path: 'sports',component:FavoriteSport},
{path: 'foods',component:FavoriteFood},
{path: '',redirectTo:'/mainpage',pathMatch: 'full'},
{path: '**',component:Notfound}
];

