import styled from "styled-components";

const StyledInput = styled.input`
  width: 100%;
  padding: 10px 12px;
  margin: 8px 0;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: #4f46e5;
  }
`;

function Input({ ...props }) {
  return <StyledInput {...props} />;
}

export default Input;
