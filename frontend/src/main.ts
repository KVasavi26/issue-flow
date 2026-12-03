import {Component,OnInit} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {HttpClient,provideHttpClient} from '@angular/common/http';
type Issue={id?:number,title:string,description:string,status:string,priority:string};
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],template:`
<main><header><div><small>PROJECT WORKSPACE</small><h1>IssueFlow</h1></div><button (click)="reset()">New issue</button></header><p class="error" *ngIf="error">{{error}}</p>
<form (ngSubmit)="save()"><h2>{{draft.id?'Edit':'Create'}} issue</h2><input name="title" aria-label="Issue title" required maxlength="120" [(ngModel)]="draft.title" placeholder="Issue title"><textarea name="description" aria-label="Description" maxlength="2000" [(ngModel)]="draft.description" placeholder="Description"></textarea><select name="priority" aria-label="Priority" [(ngModel)]="draft.priority"><option *ngFor="let p of priorities">{{p}}</option></select><select name="status" aria-label="Status" [(ngModel)]="draft.status"><option *ngFor="let s of statuses">{{s}}</option></select><button type="submit" [disabled]="busy">Save issue</button><button type="button" (click)="reset()">Cancel</button></form>
<label>Filter issues <input [(ngModel)]="query" placeholder="Title or description"></label><div class="board"><section *ngFor="let s of statuses"><h3>{{s.replace('_',' ')}} ({{filtered(s).length}})</h3><article *ngFor="let i of filtered(s)"><small>{{i.priority}}</small><h3>{{i.title}}</h3><p>{{i.description}}</p><select [disabled]="busy" [attr.aria-label]="'Status for '+i.title" [ngModel]="i.status" (ngModelChange)="move(i,$event)"><option *ngFor="let status of statuses">{{status}}</option></select><button (click)="edit(i)">Edit</button><button [disabled]="busy" class="danger" (click)="remove(i)">Delete</button></article><p *ngIf="!filtered(s).length">No issues yet.</p></section></div></main>`,styles:[`
main{max-width:1100px;margin:auto;padding:24px;color:#172b40}header{display:flex;justify-content:space-between;align-items:center}h1{font-size:40px;margin:0}small{color:#576b80}form,section,article{background:white;border:1px solid #d9e0e9;border-radius:10px;padding:16px;margin:12px 0}form{display:flex;gap:10px;flex-wrap:wrap;align-items:center}form h2{width:100%;margin:0}input,textarea,select,button{font:inherit;padding:9px;border:1px solid #aab9c5;border-radius:6px}button{background:#176e72;color:white;cursor:pointer;border:0;margin:4px}button.danger{background:#9b3434}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}article{box-shadow:0 2px 5px #0001}p{white-space:pre-wrap}.error{color:#a21}@media(max-width:700px){.board{grid-template-columns:1fr}}`]})
class App implements OnInit{
 issues:Issue[]=[];statuses=['TODO','IN_PROGRESS','DONE'];priorities=['LOW','MEDIUM','HIGH'];query='';error='';busy=false;draft:Issue={title:'',description:'',status:'TODO',priority:'MEDIUM'};
 constructor(private http:HttpClient){}
 ngOnInit(){this.load()}
 reset(){this.draft={title:'',description:'',status:'TODO',priority:'MEDIUM'}}
 edit(i:Issue){this.draft={...i}}
 load(){this.http.get<Issue[]>('/api/issues').subscribe({next:items=>{this.issues=items;this.error=''},error:()=>this.error='Could not load issues.'})}
 filtered(s:string){const q=this.query.toLowerCase();return this.issues.filter(i=>i.status===s&&(i.title+' '+i.description).toLowerCase().includes(q))}
 save(){const d=this.draft;if(this.busy||!d.title.trim())return;this.busy=true;this.error='';const req=d.id?this.http.put('/api/issues/'+d.id,d):this.http.post('/api/issues',d);req.subscribe({next:()=>{this.busy=false;this.reset();this.load()},error:()=>{this.busy=false;this.error='Could not save issue.'}})}
 move(i:Issue,status:string){if(this.busy)return;this.busy=true;const original=i.status;i.status=status;this.http.put('/api/issues/'+i.id,{...i,status}).subscribe({next:()=>{this.busy=false;this.load()},error:()=>{this.busy=false;i.status=original;this.error='Could not update status. Try again.'}})}
 remove(i:Issue){if(this.busy||!confirm('Delete this issue?'))return;this.busy=true;this.http.delete('/api/issues/'+i.id).subscribe({next:()=>{this.busy=false;this.load()},error:()=>{this.busy=false;this.error='Could not delete issue.'}})}
}
bootstrapApplication(App,{providers:[provideHttpClient()]});

