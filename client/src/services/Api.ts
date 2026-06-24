import { config } from "../configuration";
import { trimEnd, trimStart } from "lodash-es";

type RequestMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
interface RequestOptions {
  headers?: Record<string, string>;
  body?: Record<string, any>;
  query?: Record<string, string | number | boolean>;
}

class Api {
  get<Result>(
    path: string,
    options?: Omit<RequestOptions, "body">,
  ): Promise<Result> {
    return this.request<Result>(path, "GET", options);
  }

  post<Result>(path: string, options?: RequestOptions) {
    return this.request<Result>(path, "POST", options);
  }

  delete<Result>(path: string, options?: RequestOptions) {
    return this.request<Result>(path, "DELETE", options);
  }

  put<Result>(path: string, options?: RequestOptions) {
    return this.request<Result>(path, "PUT", options);
  }

  private async request<Result>(
    path: string,
    method: RequestMethod,
    { body, headers = {}, query = {} }: RequestOptions = {},
  ): Promise<Result> {
    const url = new URL(
      `${trimEnd(config.apiUrl, "/")}/${trimStart(path, "/")}`,
    );

    for (const [key, value] of Object.entries(query)) {
      url.searchParams.set(key, `${value}`);
    }

    const response = await fetch(url, {
      method,
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
      credentials: "include",
    });

    if (response.ok) {
      console.log("Everything is Okay, chill...");
    } else {
      throw new Error();
    }

    return response.json();
  }
}

export const api = new Api();
