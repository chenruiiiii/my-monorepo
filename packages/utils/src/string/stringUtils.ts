/**
 * 去除字符串前后空格（支持多行字符串）
 * @param str 输入字符串
 * @returns 处理后的字符串
 */
export const trim = (str: string): string => {
  if (typeof str !== "string") return ""; // 非字符串返回空
  return str.replace(/^\s+|\s+$/g, "");
};

/**
 * 首字母大写（仅处理第一个单词的首字母）
 * @param str 输入字符串
 * @returns 首字母大写的字符串
 */
export const capitalize = (str: string): string => {
  if (typeof str !== "string") return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const sayHello = (name: string) => {
  return `Hello, ${name} from shared utils!`;
}