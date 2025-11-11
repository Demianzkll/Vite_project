import './style.css'

import './test.ts';

import { test } from './testModule';

import {users} from './assets/users.json';
import { userCards } from './userCards.ts';

document.querySelector<HTMLDivElement>('#test')!.innerHTML = `
  <div>
    ${test('Hello from testModule')}
  </div>
`


document.querySelector<HTMLDivElement>('#users')!.innerHTML = `
  <div class="flex flex-col gap-2">
    ${userCards(users)}
    <img src="vite.svg" class="w-[200px]"/>
  </div>
`
