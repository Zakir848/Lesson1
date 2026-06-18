import styled from "styled-components";
import menuIcon from "./img/pepicons-pop--menu.png";
import menuIconHome from "./img/lineicons--telegram.png";
import menuIconQuestion from "./img/pepicons-pop--question.png";
import menuIconPartfolio from "./img/lets-icons--img-box-fill.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import {
  Container,
  Row,
  Col,
  NavItem,
  Nav,
  NavLink,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";

const MenuIcon = styled.img`
  width: 24px;
  height: 24px;
`;

const SideBarWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #fafafa;
`;

const SidebarContainer = styled.div`
  width: 250px;
  height: 80vh;
  background-color: #6d7fcc;
  color: white;
  display: flex;
  flex-direction: column;
`;

const MainTitleForApp = styled.div`
  padding: 20px;
  background-color: #5a6bb3;
  h2 {
    margin: 0;
    font-size: 2rem;
    color: white;
  }
`;

const SidebarMenu = styled.div`
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const DummyHeading = styled.div`
  font-size: 0.9rem;
  opacity: 0.8;
  margin-top: 10px;
  padding-right: 80px;
  text-transform: uppercase;
`;

const MainMenuIcon = styled.img`
  width: 18px;
  height: 18px;
  margin-right: 10px;
`;

const sidebarBtnStyles = `
  width: 100% !important;
  text-align: left !important;
  background-color: #7386d5 !important;
  color: white !important;
  border: none !important;
  padding: 10px 15px !important;
  border-radius: 5px;
`;

const StyledDropdownToggle = styled(DropdownToggle)`
  ${sidebarBtnStyles}
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MainLeftMenuButton = styled.button`
  ${sidebarBtnStyles}
  border: none;
  cursor: pointer;
`;

const MainContainer = styled.div`
  flex: 1;
  padding: 20px;
`;

const NavBarButtonApp = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 5px;
  border: none;
  background-color: #7386d5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

function App() {
  return (
    <>
      <SideBarWrapper>
        <SidebarContainer>
          <MainTitleForApp>
            <h2>
              Bootstrap <br /> Sidebar
            </h2>
          </MainTitleForApp>

          <DummyHeading>Dummy Heading</DummyHeading>

          <SidebarMenu>
            <UncontrolledDropdown nav inNavbar>
              <StyledDropdownToggle caret>Home</StyledDropdownToggle>

              <DropdownMenu dark style={{ width: "100%" }}>
                <DropdownItem header>Header</DropdownItem>
                <DropdownItem>Some Action</DropdownItem>
                <DropdownItem>Action </DropdownItem>
                <DropdownItem divider />
                <DropdownItem>Foo Action</DropdownItem>
                <DropdownItem>Bar Action</DropdownItem>
                <DropdownItem>Quo Action</DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>

            <MainLeftMenuButton>About</MainLeftMenuButton>

            <UncontrolledDropdown nav inNavbar>
              <StyledDropdownToggle caret>
                <MainMenuIcon src={menuIconHome} alt="" />
                Pages
              </StyledDropdownToggle>

              <DropdownMenu dark>
                <DropdownItem header>Header</DropdownItem>
                <DropdownItem>Some Action</DropdownItem>
                <DropdownItem>Action </DropdownItem>
                <DropdownItem divider />
                <DropdownItem>Foo Action</DropdownItem>
                <DropdownItem>Bar Action</DropdownItem>
                <DropdownItem>Quo Action</DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>

            <MainLeftMenuButton>
              <MainMenuIcon src={menuIconPartfolio} alt="" />
              Portfolio
            </MainLeftMenuButton>
            <MainLeftMenuButton>
              <MainMenuIcon src={menuIconQuestion} alt="" />
              FAQ
            </MainLeftMenuButton>
            <MainLeftMenuButton>
              <MainMenuIcon src={menuIconHome} alt="" />
              Contact
            </MainLeftMenuButton>
          </SidebarMenu>
        </SidebarContainer>
        <MainContainer>
          <Container fluid>
            <Row className="align-items-center bg-white p-3 shadow-sm rounded">
              <Col xs="9">
                <NavBarButtonApp color="info">
                  <MenuIcon src={menuIcon} alt="menuIcon" />
                </NavBarButtonApp>
              </Col>
              <Col xs="3">
                <Nav pills className="justify-content-end gap-2">
                  <NavItem>
                    <NavLink href="#">page 1</NavLink>
                  </NavItem>

                  <NavItem>
                    <NavLink href="#">page 2</NavLink>
                  </NavItem>

                  <NavItem>
                    <NavLink href="#">page 3</NavLink>
                  </NavItem>

                  <NavItem>
                    <NavLink href="#">page 4</NavLink>
                  </NavItem>
                </Nav>
              </Col>
            </Row>
          </Container>
        </MainContainer>
      </SideBarWrapper>
    </>
  );
}

export default App;
