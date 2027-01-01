import { Routes } from '@angular/router';
import path from 'node:path';
import { Homepage } from './pages/homepage/homepage';
import { Root } from './shared/root/root';
import { Calculator } from './pages/calculator/calculator';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/homepage',
        pathMatch: 'full'
    },
    {
        path: '',
        component: Root,
        children: [
            {
                path: 'homepage',
                component: Homepage,
               
            },
            {
                path: 'calculator',
                component: Calculator,
                data: {
                    responsiveNavbar: true,
                }
            },
        ]

    }

];


