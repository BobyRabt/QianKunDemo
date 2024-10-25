import request from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class EnterpriseAuthStore {

    account: string = '';

    pwd: string = '';

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setAccount = (_account: string) => {

    }

    @action
    setPwd = (_pwd: string) => {
        this.pwd = _pwd;
    }

    
}