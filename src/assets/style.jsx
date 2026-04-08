import styled from "styled-components";


export const Container = styled.div`
align-items : center;
display: flex;
justify-content : center;
min-height : 100vh;
`


export const Titre = styled.h1`
font-weight: bold;
font-size : 30px;

@media (max-width : 500px){
font-size : 20px}`


export const Card = styled.div `
background-color : #eee8f5 ;
width : 100%;
padding : 30px;
border-radius : 15px;
display: flex;
flex-direction : column;
align-items : center;
gap : 15px;
box-shadow : 0 10px 25px rgba(0,0,0,0.1);
max-width : 450px;
text-align : center;
`


export const Button = styled.button`
background-color : #d4d2f3;
flex: 1;
width : 80px;
text-align : center;
padding :13px 15px;
border : none;
border-radius : 8px;
color : ${(props)=>props.$color || "#04030e"};
cursor : pointer;
font-weight : bold;
font-size : 15px;
transition : all 0.2s ease;

&:hover{
background-color : ${(props)=>props.$hover || "#c4adee"};
color : ${(props)=>props.$hovercolor || "#000000"};
}
`


export const ButtonCard = styled.div`
display: flex;
border : none;
background-color : #eee8f5;
gap : 10px; 
width : 100%;

@media (max-width : 500px){
flex-direction : column;}
`


export const Number =  styled.span`
font-size : 28px;
color : rgb(11, 179, 39);
font-weight :bold;

@media(max-width : 500px){
font-size : 22px;}
`