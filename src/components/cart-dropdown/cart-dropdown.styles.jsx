import styled from "styled-components";

import {BaseButton, GoogleSignInButton, InvertedButton} from "../button/button.styles.jsx";

export const CartDropdownContainer = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 260px;
  min-height: 340px;
  max-height: 420px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border: 1px solid black;
  background-color: white;
  top: 90px;
  right: 40px;
  z-index: 5;
  
  ${BaseButton},
  ${GoogleSignInButton},
  ${InvertedButton} {
    margin-top: auto;
    white-space: nowrap;
    flex-shrink: 0;
  }
`

export const EmptyMessage = styled.span`
  font-size: 18px;
  margin: 50px auto;
`

export const CartItems = styled.div`
  max-height: 240px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
`