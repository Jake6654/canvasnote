// this compoenent is for managing ui components from shadcn
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub, // 2. '폴더' 기능을 위해 import
  SidebarMenuSubItem, // 2. '폴더' 기능을 위해 import
  SidebarMenuSubButton, // 2. '폴더' 기능을 위해 import
  SidebarFooter,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// 아이콘 (lucide-react)
import {
  LogIn,
  LogOut,
  ChevronUp,
  User as UserIcon,
  File,
  Folder,
  Plus,
  ChevronDown,
  Home,
  Settings,
} from "lucide-react";

// --- Mock 데이터 ---
// 폴더 및 하위 페이지
const folders = [
  {
    name: "Engineering",
    pages: [
      { title: "Roadmap", url: "#" },
      { title: "Specs", url: "#" },
      { title: "Tasks", url: "#" },
    ],
  },
  {
    name: "Product",
    pages: [{ title: "Designs", url: "#" }],
  },
];

// 폴더에 속하지 않은 단일 페이지
const standalonePages = [
  { title: "Home", url: "#", icon: Home },
  { title: "Settings", url: "#", icon: Settings },
];
// --- Mock 데이터 끝 ---

// === 1. test user for footer ===
const mockUser = {
  name: "Nomad User", // 스크린샷의 'N'에 맞게 'N'으로 시작하는 이름
  email: "nomad@example.com",
  image: "", // 이미지가 없으면 AvatarFallback('N')이 표시됩니다.
};

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        {/* === 페이지 및 폴더 섹션 (이전과 동일) === */}
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupAction title="Create new page">
            <Plus className="h-4 w-4" />
            <span className="sr-only">Create new page</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              {standalonePages.map((page) => (
                <SidebarMenuItem key={page.title}>
                  <SidebarMenuButton asChild>
                    <a href={page.url}>
                      <page.icon className="h-4 w-4" />
                      <span>{page.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {folders.map((folder) => (
                <Collapsible
                  key={folder.name}
                  defaultOpen
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton>
                        <Folder className="h-4 w-4" />
                        <span>{folder.name}</span>
                        <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {folder.pages.map((page) => (
                          <SidebarMenuSubItem key={page.title}>
                            <SidebarMenuSubButton asChild>
                              <a href={page.url}>
                                <File className="h-4 w-4" />
                                <span>{page.title}</span>
                              </a>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* === 2. 하드코딩된 Footer UI === */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton>
                  <Avatar className="h-6 w-6">
                    {/* 가짜 이미지 주소 사용 */}
                    <AvatarImage src={mockUser.image || undefined} />
                    {/* 가짜 이름의 첫 글자 사용 */}
                    <AvatarFallback>
                      {mockUser.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  {/* 가짜 이름 사용 */}
                  <span className="truncate">{mockUser.name}</span>
                  <ChevronUp className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                className="w-[--radix-popper-anchor-width] mb-2"
              >
                {/* 가짜 이메일 사용 */}
                <DropdownMenuLabel className="truncate">
                  {mockUser.email}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <UserIcon className="mr-2 h-4 w-4" />
                  <span>Account</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  // onClick은 나중에 signOut()을 연결합니다.
                  className="text-red-500"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
