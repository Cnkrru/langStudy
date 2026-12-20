// ============================== //
// writeTime: 2026-12-18
// type: javascript
// des: 文章模板生成脚本，新增 order 查重防止覆盖已有文章，终端日志改用 util 上色
// ============================== //

import fs from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { styleText } from "node:util";

// 脚本目录与文章目录，路径统一按脚本自身位置推导
const scriptDir = import.meta.dirname;
const postDir = path.join(scriptDir, "..", "posts");

// 终端日志前缀，按级别上色
const error = styleText("red", "[ERROR]");
const info = styleText("blue", "[INFO]");
const warn = styleText("yellow", "[WARN]");

/*
 * fn:生成文章模板
 * des:按固定字段顺序拼接 YAML 头与正文骨架
 * type:private
 * param:order 序号；title 标题；date 日期；category 分类
 * param:tags 标签（逗号分隔，写入数组）；description 描述；keywords 关键词
 * return：完整文章模板文本
 */
function postTemplate(
  order,
  title,
  date,
  category,
  tags,
  description,
  keywords,
) {
  return `---
order: ${order}
title: ${title}
date: ${date}
category: ${category}
tags: [${tags}]
description: ${description}
keywords: ${keywords}
---

## 简介

## 详细
`;
}

/*
 * fn:读取文章目录
 * des:列出 posts 目录下的全部条目名，供 order 查重使用
 * type:private
 * return：目录条目名数组
 */
function getPostList() {
  let postList = fs.readdirSync(postDir);
  return postList;
}

/*
 * fn:校验order
 * des:按 post-《order》.md 拼出目标文件名，与文章目录条目逐个比对
 * type:private
 * param:order 用户输入的序号（字符串，直接参与文件名拼接）
 * return：true 未重复；false 已存在同名文章
 */
function checkOrder(order) {
  let postName = `post-${order}.md`;

  let posts = getPostList();
  if (postName === " ") {
    console.error(`${error}:order为空,请重新运行脚本`);
    return;
  }
  for (let i = 0; i < posts.length; i++) {
    if (postName === posts[i]) {
      console.error(`${error}:order重复,请重新运行脚本`);
      return false;
    }
  }
  return true;
}

/*
 * fn:交互收集元数据
 * des:依次询问 7 个字段，order 先查重，重复则提前结束，否则收齐后返回文章模板和序号
 * type:private
 * return：文章模板文本与序号；order 重复时返回空
 */
async function askMatter() {
  let order = 0;
  let title = "";
  let date = "";
  let category = "";
  let tags = "";
  let description = "";
  let keywords = "";
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  console.log("//====================//");
  console.log("//===文章元数据模板===//");
  console.log("//====================//");
  for (let flag = 0; flag < 7; flag++) {
    if (flag === 0) {
      order = await rl.question("order: ");
      let checkOrderRes = checkOrder(order);
      if (!checkOrderRes) {
        return;
      }
    } else if (flag === 1) {
      title = await rl.question("title: ");
    } else if (flag === 2) {
      date = await rl.question("date: ");
    } else if (flag === 3) {
      category = await rl.question("category: ");
    } else if (flag === 4) {
      tags = await rl.question("tags: ");
    } else if (flag === 5) {
      description = await rl.question("des: ");
    } else if (flag === 6) {
      keywords = await rl.question("keywords: ");
    }
  }
  rl.close();

  let matter = postTemplate(
    order,
    title,
    date,
    category,
    tags,
    description,
    keywords,
  );

  return { matter, order };
}

/*
 * fn:入口
 * des:收集元数据后写入 posts/post-《order》.md
 * type:private
 * return：无
 */
async function main() {
  const res = await askMatter();
  const postPath = path.join(scriptDir, "..", "posts", `post-${res.order}.md`);
  fs.writeFileSync(postPath, res.matter);
}

main();
