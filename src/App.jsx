import { Navbar, Nav, Button, Container, Col, Row } from "react-bootstrap";
import { useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import cay from "./assets/cay.jpg";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  const [darkMode, setDarkMode] = useState(false);
  const info = [
    { icon: "💧", title: "Tưới nước", value: "7-10 ngày/lần" },
    { icon: "☀️", title: "Ánh sáng", value: "Ánh sáng gián tiếp" },
    { icon: "🌡️", title: "Nhiệt độ", value: "21-25°C" },
    { icon: "💨", title: "Độ ẩm", value: "60-80%" },
  ];
  return (
     <div data-bs-theme={darkMode ? "dark" : "light"} className="bg-body text-body" style={{ minHeight: "100vh" }}>
      <Navbar
        bg={darkMode ? "dark" : "white"}
        variant={darkMode ? "dark" : "light"} //tự điều chỉnh màu theo mode
        expand="lg"
      >
        <Container className="justify-content-between head">
          <Navbar.Brand href="#">🌿 Plantify</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" /> {/* ← thêm id */}
          <Navbar.Collapse id="basic-navbar-nav">
            {" "}
            <Nav className="mx-auto">
              <Nav.Link href="#" className="menu">
                Trang chủ
              </Nav.Link>
              <Nav.Link href="#" className="menu">
                Khám phá
              </Nav.Link>
              <Nav.Link href="#" className="menu">
                Gian hàng
              </Nav.Link>
              <Nav.Link href="#" className="menu">
                Bác sĩ AI
              </Nav.Link>
              <Nav.Link href="#" className="menu">
                Đồ thị tri thức
              </Nav.Link>
              <Nav.Link href="#" className="menu">
                Blog
              </Nav.Link>
            </Nav>
            <Nav className="align-items-center">
              <Button
                variant="outline-secondary"
                className="me-2"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? "☀️" : "🌙"}
              </Button>
              <Nav.Link href="#">Hỏi AI</Nav.Link>
              <Nav.Link href="#">Đăng nhập</Nav.Link>
              <Button variant="success">Đăng ký</Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <br></br>
      

      <div>

        <div className="back">
        <IoMdArrowRoundBack /> quay lại
      </div>
        <Container fluid className="px-4">
  <Row className="w-100 align-items-start">
    <Col xs={7}>
      <img src={cay} alt="cay canh" className="img"></img>
    </Col>

    <Col xs={5}>
      <p className="text">Dễ</p>
      <p className="MD">
        <b>Monstera Deliciosa</b>
      </p>
      <p className="nghieng text2">Monstera Deliciosa</p>
      <div className="para">
        <p className="text">Cây Monstera</p>
        <p className="text">Trầu Bà Lá Xẻ</p>
      </div>
      <p className="text2">
        Monstera Deliciosa là loại cây cảnh nội thất phổ biến với lá xẻ
        độc đáo. Cây dễ trồng, thích hợp cho người mới bắt đầu và có khả
        năng thanh lọc không khí tốt
      </p>
      <Container fluid>
        <Row>
          {info.map((item, index) => (
            <Col xs={6} key={index} className="mb-3">
              <div className="info-card">
                <span className="info-icon">{item.icon}</span>
                <div>
                  <p className="info-title">{item.title}</p>
                  <p className="info-value">{item.value}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </Col>
  </Row>
</Container>
      </div>
    </div>
  );
}

export default App;
