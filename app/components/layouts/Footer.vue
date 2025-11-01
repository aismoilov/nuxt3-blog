<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-left">
        <p class="small-text">Is there a project?</p>
        <h2 class="title">
          Let’s work<br />
          <span>together</span>
        </h2>
      </div>

      <div class="footer-right">
        <div class="contact-block">
          <p>For all questions</p>
          <p class="contact">+7 (920) 278—00—68</p>
          <p class="contact">qtimagency.com</p>
        </div>

        <div class="office-block">
          <p>Office in Russia</p>
          <p class="address">139 Ruben Station Lake Drew, NM 52678</p>
          <button class="circle-btn">✈</button>
        </div>

        <div class="office-block">
          <p>Office in Dubai</p>
          <p class="address">139 Ruben Station Lake Drew, NM 52678</p>
          <button class="circle-btn">✈</button>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="socials">
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">Telegram</a>
      </div>

      <button class="go-btn">Go</button>

      <div class="links">
        <a href="#">Behance</a>
        <a href="#">LinkedIn</a>
        <a href="#">Privacy Policy</a>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background: $footer-bg;
  padding: 80px 60px 0;
  color: $footer-color;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 70vh;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;

  .footer-content {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    max-width: $content-max-width;
    width: 100%;
    margin: 0 auto;

    .footer-left {
      flex: 1 1 45%;
    }

    .footer-right {
      flex: 1 1 45%;
      display: flex;
      flex-direction: column;
      gap: 20px;

      .contact-block,
      .office-block {
        p {
          margin: 4px 0;
          font-size: 14px;
        }
      }
    }
  }

  .small-text {
    font-size: 14px;
    margin-bottom: 8px;
  }

  .title {
    font-size: 60px;
    font-weight: 600;
    line-height: 1.1;

    span {
      border-bottom: 2px solid $footer-color;
    }
  }

  .contact {
    font-weight: 500;
  }

  .address {
    color: #333;
    font-size: 14px;
    margin-bottom: 8px;
  }

  .circle-btn {
    width: 30px;
    height: 30px;
    border: none;
    background: $circle-btn-bg;
    color: $circle-btn-color;
    border-radius: 50%;
    cursor: pointer;
  }

  .footer-bottom {
    margin-top: 60px;
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;

    .socials,
    .links {
      display: flex;
      gap: 20px;

      a {
        color: $footer-color;
        text-decoration: none;
        font-size: 14px;
      }
    }
  }

  .go-btn {
    width: 200px;
    height: 200px;
    background: $circle-btn-bg;
    color: $circle-btn-color;
    border-radius: 50%;
    border: none;
    font-size: 24px;
    cursor: pointer;
    transition: transform 0.3s ease;
    position: absolute;
    left: calc(50% - 100px);
    right: calc(50% - 100px);
    bottom: -100px;
    padding-bottom: 40px;

    &:hover {
      transform: scale(1.05);
    }
  }

  @media (max-width: 1024px) {
    .title {
      font-size: 46px;
    }
  }

  @media (max-width: 768px) {
    padding: 60px 30px;
    text-align: center;

    .footer-content {
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .footer-right {
      align-items: center;
    }

    .footer-bottom {
      flex-direction: column;
      align-items: center;
      gap: 30px;
    }

    .go-btn {
      width: 80px;
      height: 80px;
      font-size: 14px;
    }
  }
}
</style>
