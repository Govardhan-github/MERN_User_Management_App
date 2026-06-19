import { Service } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Service()
export class ApiService {
    sub$ = new Subject();
    bsub$ = new BehaviorSubject('initial value');
}
