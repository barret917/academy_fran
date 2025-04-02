import { Item ,IconWrapper} from "./ItemMerit.styled"

export const ItemMerit = ({children}:any) => {
    return (
      <Item>
      <IconWrapper/>        
          {children}
        </Item>
    )
}