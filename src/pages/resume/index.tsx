import { graphql, PageProps, HeadProps, useStaticQuery } from 'gatsby';
import React from 'react';
import styled from 'styled-components';

import FollowBudge from '../../components/FollowBadge';
import PostJsonLd from '../../components/json/PostJsonLd';
import Layout from '../../components/Layout';

import postContentStyle from '../../styles/postContent';
import postCustomBlockStyle from '../../styles/postCustomBlock';
import postSyntaxHighlightStyle from '../../styles/postSyntaxHighlight';

import svgPattern from '../../../static/images/svg/others/pattern.svg';

import { PostPageContext } from '../../models';

import 'katex/dist/katex.min.css';
import { twemojiParse } from '../../utils/twemoji.util';
import SEO from '../../components/SEO';
import { useLocation } from '@reach/router';

const Content = styled.section`
  position: relative;
  background: #fff;
  overflow: hidden;
  font-size: 16px;
  &:before,
  &:after {
    content: '';
    position: absolute;
    width: 0;
    height: 0;
    z-index: 5;
  }
  &:before {
    top: 0;
    left: 0;
    border-top: 20px solid ${(props) => props.theme.colors.background};
    border-right: 20px solid transparent;
  }
  &:after {
    bottom: 0;
    right: 0;
    border-bottom: 20px solid ${(props) => props.theme.colors.background};
    border-left: 20px solid transparent;
  }
  @media screen and (max-width: ${(props) => props.theme.responsive.small}) {
    margin: 0 -${(props) => props.theme.sideSpace.small};
    &:before,
    &:after {
      content: none;
    }
  }
`;

const HeroImage = styled.p`
  position: relative;
  background: ${(props) => props.theme.colors.blackLight};
  text-align: center;
  background-image: url('${svgPattern}');
  background-repeat: repeat;
  background-size: 400px;
  min-height: 230px;
  display: flex;
  align-items: center;
  justify-content: center;
  .emoji {
    width: 110px;
    height: 110px;
  }
  @media screen and (max-width: ${(props) => props.theme.responsive.small}) {
    min-height: 190px;
  }
`;

const ContentMain = styled.div`
  padding: 1.8em ${(props) => props.theme.sideSpace.contentLarge};
  @media screen and (max-width: ${(props) => props.theme.responsive.small}) {
    padding: 30px ${(props) => props.theme.sideSpace.contentSmall};
  }
`;

const PostTitle = styled.h1`
  margin: 0.1em 0 0.3em;
  font-size: 1.8em;
  @media screen and (max-width: ${(props) => props.theme.responsive.small}) {
    font-size: 25px;
  }
  font-weight: 700;
  line-height: 1.5;
`;

const PostDate = styled.time`
  display: block;
  color: ${(props) => props.theme.colors.silver};
  font-size: 0.9em;
  letter-spacing: 0.05em;
`;

const PostContent = styled.div`
  ${postSyntaxHighlightStyle}
  ${postContentStyle}
  ${postCustomBlockStyle}
`;

const ResumeTemplate = (data: any) => {
  // const data = useStaticQuery(graphql`
  //   query {
  //     mdx(frontmatter: { slug: { eq: "resume" } }) {
  //       id
  //       body
  //       frontmatter {
  //         title
  //         date(formatString: "YYYY.MM.DD")
  //         emoji
  //         description
  //       }
  //     }
  //   }
  // `);

  console.log(data);

  // const { site, mdx } = {} as any;
  // const { siteUrl, title: siteTitle } = site!.siteMetadata!;
  // const { title, date, category, emoji, slug } = mdx!.frontmatter!;
  // const location = useLocation();
  // const locationFullUrl = `${siteUrl + location.pathname}`;

  // const disqusConfig = {
  //   url: locationFullUrl,
  //   identifier: mdx!.id,
  //   title,
  // };

  return (
    <Layout location={location} title={'이력서!!!!!!!!!!!!!!!!!!!'}>
      <Content>
        <HeroImage
          dangerouslySetInnerHTML={{
            __html: twemojiParse('😺'),
          }}
        />
        <ContentMain>
          <PostDate>하이</PostDate>
          <PostTitle>하이</PostTitle>
          <PostContent>하이</PostContent>
          <FollowBudge />
        </ContentMain>
      </Content>
    </Layout>
  );
};

export default ResumeTemplate;

export const pageQuery = graphql`
  query ResumeById($id: String) {
    site {
      siteMetadata {
        title
        author
        siteUrl
      }
    }
    mdx(id: { eq: $id }) {
      id
      excerpt(pruneLength: 160)
      body
      frontmatter {
        title
        description
        date(formatString: "YYYY.MM.DD")
        emoji
        category
        slug
      }
    }
  }
`;
